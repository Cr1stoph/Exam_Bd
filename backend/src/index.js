require('dotenv').config();

const express = require('express');
const cors = require('cors');
const { MongoClient } = require('mongodb');
const oracledb = require('oracledb');

// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------
const PORT = Number(process.env.PORT || 3000);
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017';
const MONGO_DB = process.env.MONGO_DB || 'truck_rental';

const ORACLE_CONFIG = {
  user: process.env.ORACLE_USER || 'system',
  password: process.env.ORACLE_PASSWORD || 'oracle',
  connectString: process.env.ORACLE_CONNECT_STRING || 'localhost:1521/FREEPDB1',
};

// oracledb 6+ runs in Thin mode by default (no Instant Client needed).
oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT;
oracledb.autoCommit = true;

// ---------------------------------------------------------------------------
// State
// ---------------------------------------------------------------------------
let mongoClient;
let mongoDb;
let mongoStatus = { connected: false, error: null };

let oraclePool = null;
let oracleStatus = { connected: false, error: null, mode: 'thin' };

// ---------------------------------------------------------------------------
// Mongo helpers
// ---------------------------------------------------------------------------
async function connectMongo() {
  try {
    mongoClient = new MongoClient(MONGO_URI, {
      serverSelectionTimeoutMS: 3000,
      connectTimeoutMS: 3000,
    });
    await mongoClient.connect();
    mongoDb = mongoClient.db(MONGO_DB);
    await mongoDb.command({ ping: 1 });
    mongoStatus = { connected: true, error: null };
    console.log(`[mongo] Conectado a ${MONGO_URI} / ${MONGO_DB}`);
  } catch (err) {
    mongoStatus = { connected: false, error: err.message };
    mongoDb = null;
    console.warn(`[mongo] No conectado: ${err.message}`);
  }
}

function getArriendosCollection() {
  if (!mongoDb) throw new Error('MongoDB no está conectado');
  return mongoDb.collection('arriendos');
}

// ---------------------------------------------------------------------------
// Oracle helpers (fallback resiliente: la API nunca cae si Oracle falla)
// ---------------------------------------------------------------------------
async function connectOracle() {
  try {
    oraclePool = await oracledb.createPool({
      ...ORACLE_CONFIG,
      poolMin: Number(process.env.ORACLE_POOL_MIN || 0),
      poolMax: Number(process.env.ORACLE_POOL_MAX || 4),
      poolIncrement: 1,
      poolTimeout: 30,
      queueTimeout: 3000,
    });
    // Prueba real de conexión
    const conn = await oraclePool.getConnection();
    await conn.execute('SELECT 1 AS ok FROM DUAL');
    await conn.close();
    oracleStatus = { connected: true, error: null, mode: 'thin' };
    console.log(`[oracle] Conectado a ${ORACLE_CONFIG.connectString} (Thin mode)`);
  } catch (err) {
    oracleStatus = { connected: false, error: err.message, mode: 'thin' };
    oraclePool = null;
    console.warn(`[oracle] No conectado (fallback activo): ${err.message}`);
  }
}

async function withOracle(fn) {
  if (!oraclePool) {
    const err = new Error('Oracle no está conectado. Verifique .env y que la BD esté disponible.');
    err.code = 'ORACLE_UNAVAILABLE';
    throw err;
  }
  let conn;
  try {
    conn = await oraclePool.getConnection();
    return await fn(conn);
  } finally {
    if (conn) {
      try {
        await conn.close();
      } catch (_) {
        // noop: no debe romper la API
      }
    }
  }
}

async function readDbmsOutput(conn) {
  const lines = [];
  // DBMS_OUTPUT.GET_LINE devuelve status != 0 cuando no hay más líneas
  for (let i = 0; i < 1000; i += 1) {
    const r = await conn.execute(
      `BEGIN DBMS_OUTPUT.GET_LINE(:line, :status); END;`,
      {
        line: { dir: oracledb.BIND_OUT, type: oracledb.STRING, maxSize: 32767 },
        status: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER },
      }
    );
    if (r.outBinds.status !== 0) break;
    lines.push(r.outBinds.line ?? '');
  }
  return lines;
}

async function runProcedureWithDbmsOutput(procSql, binds = {}) {
  return withOracle(async (conn) => {
    await conn.execute(`BEGIN DBMS_OUTPUT.ENABLE(NULL); END;`);
    await conn.execute(procSql, binds);
    const output = await readDbmsOutput(conn);
    return output;
  });
}

// ---------------------------------------------------------------------------
// App
// ---------------------------------------------------------------------------
const app = express();
app.use(cors());
app.use(express.json());

// Utilidad para medir latencia de endpoints NoSQL
function withLatency(handler) {
  return async (req, res) => {
    const start = process.hrtime.bigint();
    try {
      await handler(req, res, start);
    } catch (err) {
      const ms = Number(process.hrtime.bigint() - start) / 1e6;
      res.status(500).json({ ok: false, ms: Number(ms.toFixed(2)), error: err.message });
    }
  };
}

function sendMongoUnavailable(res, start) {
  const ms = start ? Number((Number(process.hrtime.bigint() - start) / 1e6).toFixed(2)) : undefined;
  return res.status(503).json({
    ok: false,
    ms,
    error: 'MongoDB no está conectado',
    detail: mongoStatus.error,
  });
}

function sendOracleUnavailable(res, err) {
  return res.status(503).json({
    ok: false,
    source: 'oracle',
    error: err.message,
    detail: oracleStatus.error,
    hint: 'La API sigue operativa. Revise Oracle/.env y reintente.',
  });
}

// ---------------------------------------------------------------------------
// Root
// ---------------------------------------------------------------------------
app.get('/', (_req, res) => {
  res.json({
    name: 'Truck Rental API',
    ok: true,
    endpoints: {
      status: 'GET /api/status',
      sql: [
        'GET /api/sql/flota',
        'GET /api/sql/clientes-categorias',
        'GET /api/sql/auditoria',
        'POST /api/sql/ejecutar-reporte',
      ],
      nosql: [
        'GET /api/nosql/arriendos?run=&patente=&estado=',
        'GET /api/nosql/estadisticas',
        'POST /api/nosql/arriendos',
        'PATCH /api/nosql/arriendos/:id/finalizar',
        'DELETE /api/nosql/arriendos/:id',
      ],
    },
  });
});

// ---------------------------------------------------------------------------
// STATUS
// ---------------------------------------------------------------------------
app.get('/api/status', async (_req, res) => {
  // Refrescar estado Oracle si no hay pool (permite recuperar sin reiniciar)
  if (!oraclePool) {
    // intento liviano no bloqueante largo: no recreamos pool aquí para evitar tormenta,
    // pero reportamos el último estado conocido.
  }

  let mongoCounts = { clientes: null, camiones: null, arriendos: null };
  let mongoOk = mongoStatus.connected;
  if (mongoDb) {
    try {
      const [clientes, camiones, arriendos] = await Promise.all([
        mongoDb.collection('clientes').countDocuments(),
        mongoDb.collection('camiones').countDocuments(),
        mongoDb.collection('arriendos').countDocuments(),
      ]);
      mongoCounts = { clientes, camiones, arriendos };
      mongoOk = true;
      mongoStatus = { connected: true, error: null };
    } catch (err) {
      mongoOk = false;
      mongoStatus = { connected: false, error: err.message };
    }
  }

  let oracleCounts = { camiones: null, clientes: null, arriendos: null, auditoria: null };
  let oracleOk = false;
  if (oraclePool) {
    try {
      oracleCounts = await withOracle(async (conn) => {
        const q = async (sql) => (await conn.execute(sql)).rows[0].TOTAL;
        const [camiones, clientes, arriendos, auditoria] = await Promise.all([
          q('SELECT COUNT(*) AS total FROM CAMION'),
          q('SELECT COUNT(*) AS total FROM CLIENTE'),
          q('SELECT COUNT(*) AS total FROM ARRIENDO_CAMION'),
          q('SELECT COUNT(*) AS total FROM AUDITORIA_ARRIENDO'),
        ]);
        return { camiones, clientes, arriendos, auditoria };
      });
      oracleOk = true;
      oracleStatus = { connected: true, error: null, mode: 'thin' };
    } catch (err) {
      oracleOk = false;
      oracleStatus = { connected: false, error: err.message, mode: 'thin' };
    }
  }

  res.json({
    ok: true,
    service: 'truck-rental-api',
    timestamp: new Date().toISOString(),
    oracle: {
      connected: oracleOk,
      mode: oracleStatus.mode,
      connectString: ORACLE_CONFIG.connectString,
      error: oracleOk ? null : oracleStatus.error,
      counts: oracleCounts,
    },
    mongodb: {
      connected: mongoOk,
      uri: MONGO_URI,
      db: MONGO_DB,
      error: mongoOk ? null : mongoStatus.error,
      counts: mongoCounts,
    },
  });
});

// ---------------------------------------------------------------------------
// SQL ENDPOINTS (Oracle) - fallback resiliente
// ---------------------------------------------------------------------------
app.get('/api/sql/flota', async (_req, res) => {
  try {
    const data = await withOracle(async (conn) => {
      const camiones = await conn.execute(
        `SELECT c.nro_patente,
                c.color,
                c.motor,
                c.anio,
                c.valor_arriendo_dia,
                c.valor_garantia_dia,
                c.id_tipo_camion,
                tc.nombre_tipo_camion,
                c.numrun_emp,
                c.id_marca,
                m.nombre_marca,
                FN_TOTAL_CAMIONES_REGISTRADOS() AS total_camiones_registrados,
                FN_CALCULAR_COSTO_ESTIMADO(5, c.valor_arriendo_dia) AS costo_estimado_5_dias
         FROM CAMION c
         LEFT JOIN TIPO_CAMION tc ON tc.id_tipo_camion = c.id_tipo_camion
         LEFT JOIN MARCA m ON m.id_marca = c.id_marca
         ORDER BY c.nro_patente`
      );

      const total = await conn.execute(
        `SELECT FN_TOTAL_CAMIONES_REGISTRADOS() AS total FROM DUAL`
      );

      return {
        total_camiones_registrados: total.rows[0]?.TOTAL ?? null,
        camiones: camiones.rows,
      };
    });

    res.json({ ok: true, source: 'oracle', ...data });
  } catch (err) {
    if (err.code === 'ORACLE_UNAVAILABLE' || !oraclePool) return sendOracleUnavailable(res, err);
    res.status(500).json({ ok: false, source: 'oracle', error: err.message });
  }
});

app.get('/api/sql/clientes-categorias', async (_req, res) => {
  try {
    const data = await withOracle(async (conn) => {
      const result = await conn.execute(
        `SELECT c.numrun_cli,
                c.dvrun_cli,
                c.pnombre_cli,
                c.snombre_cli,
                c.appaterno_cli,
                c.apmaterno_cli,
                c.renta,
                c.id_tipo_cli,
                PKG_GESTION_CLIENTES.FN_CATEGORIZAR_CLIENTE(c.numrun_cli) AS categoria
         FROM CLIENTE c
         ORDER BY c.numrun_cli`
      );
      return result.rows;
    });

    res.json({ ok: true, source: 'oracle', total: data.length, clientes: data });
  } catch (err) {
    if (err.code === 'ORACLE_UNAVAILABLE' || !oraclePool) return sendOracleUnavailable(res, err);
    res.status(500).json({ ok: false, source: 'oracle', error: err.message });
  }
});

app.get('/api/sql/auditoria', async (_req, res) => {
  try {
    const data = await withOracle(async (conn) => {
      const result = await conn.execute(
        `SELECT id_audit,
                id_arriendo,
                monto_registrado,
                fecha_registro,
                usuario
         FROM AUDITORIA_ARRIENDO
         ORDER BY id_audit DESC`
      );
      return result.rows;
    });

    res.json({ ok: true, source: 'oracle', total: data.length, auditoria: data });
  } catch (err) {
    if (err.code === 'ORACLE_UNAVAILABLE' || !oraclePool) return sendOracleUnavailable(res, err);
    res.status(500).json({ ok: false, source: 'oracle', error: err.message });
  }
});

app.post('/api/sql/ejecutar-reporte', async (req, res) => {
  const body = req.body || {};
  const run = body.run ?? body.numrun_cli ?? body.numrun ?? null;
  const tipo = String(body.tipo || (run ? 'cliente' : 'gerencial')).toLowerCase();

  try {
    let output;
    let procedimiento;

    if (tipo === 'cliente' || run !== null) {
      const runNum = Number(run);
      if (!Number.isFinite(runNum)) {
        return res.status(400).json({
          ok: false,
          error: 'Debe indicar "run" (numérico) para el reporte de cliente, o tipo="gerencial".',
        });
      }
      procedimiento = 'PKG_GESTION_CLIENTES.PRC_PROCESAR_HISTORIAL_CLIENTE';
      output = await runProcedureWithDbmsOutput(
        `BEGIN PKG_GESTION_CLIENTES.PRC_PROCESAR_HISTORIAL_CLIENTE(:run); END;`,
        { run: runNum }
      );
      return res.json({ ok: true, source: 'oracle', tipo: 'cliente', run: runNum, procedimiento, dbms_output: output });
    }

    procedimiento = 'PKG_TRUCK_RENTAL.PRC_GENERAR_REPORTE_GERENCIAL';
    output = await runProcedureWithDbmsOutput(
      `BEGIN PKG_TRUCK_RENTAL.PRC_GENERAR_REPORTE_GERENCIAL; END;`
    );
    return res.json({ ok: true, source: 'oracle', tipo: 'gerencial', procedimiento, dbms_output: output });
  } catch (err) {
    if (err.code === 'ORACLE_UNAVAILABLE' || !oraclePool) return sendOracleUnavailable(res, err);
    res.status(500).json({ ok: false, source: 'oracle', error: err.message });
  }
});

// ---------------------------------------------------------------------------
// NOSQL ENDPOINTS (MongoDB) - con medición de latencia en ms
// ---------------------------------------------------------------------------
app.get('/api/nosql/arriendos', withLatency(async (req, res, start) => {
  if (!mongoDb) return sendMongoUnavailable(res, start);

  const { run, patente, estado } = req.query;
  const filter = {};
  if (run !== undefined && run !== '') {
    const runNum = Number(run);
    if (!Number.isFinite(runNum)) {
      const ms = Number((Number(process.hrtime.bigint() - start) / 1e6).toFixed(2));
      return res.status(400).json({ ok: false, ms, error: 'El parámetro run debe ser numérico' });
    }
    filter['cliente._id'] = runNum;
  }
  if (patente) filter['camion._id'] = String(patente).toUpperCase();
  if (estado) filter.estado = String(estado).toUpperCase();

  const data = await getArriendosCollection().find(filter).sort({ fecha_inicio: -1 }).toArray();
  const ms = Number((Number(process.hrtime.bigint() - start) / 1e6).toFixed(2));
  res.json({ ok: true, source: 'mongodb', ms, total: data.length, filter, arriendos: data });
}));

app.get('/api/nosql/estadisticas', withLatency(async (_req, res, start) => {
  if (!mongoDb) return sendMongoUnavailable(res, start);

  const data = await getArriendosCollection().aggregate([
    {
      $group: {
        _id: '$estado',
        cantidad: { $sum: 1 },
        ingresos_total: { $sum: '$costo.total' },
        ticket_promedio: { $avg: '$costo.total' },
        dias_promedio: { $avg: '$dias' },
      },
    },
    { $sort: { cantidad: -1 } },
  ]).toArray();

  const ms = Number((Number(process.hrtime.bigint() - start) / 1e6).toFixed(2));
  res.json({ ok: true, source: 'mongodb', ms, total_grupos: data.length, estadisticas: data });
}));

app.post('/api/nosql/arriendos', withLatency(async (req, res, start) => {
  if (!mongoDb) return sendMongoUnavailable(res, start);

  const body = req.body;
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    const ms = Number((Number(process.hrtime.bigint() - start) / 1e6).toFixed(2));
    return res.status(400).json({ ok: false, ms, error: 'Body JSON inválido' });
  }

  // Normalización mínima de fechas si vienen como string ISO
  const doc = { ...body };
  for (const field of ['fecha_inicio', 'fecha_devolucion']) {
    if (typeof doc[field] === 'string') doc[field] = new Date(doc[field]);
  }
  if (Array.isArray(doc.pagos)) {
    doc.pagos = doc.pagos.map((p) => ({ ...p, fecha: typeof p.fecha === 'string' ? new Date(p.fecha) : p.fecha }));
  }
  if (Array.isArray(doc.auditoria)) {
    doc.auditoria = doc.auditoria.map((a) => ({ ...a, fecha: typeof a.fecha === 'string' ? new Date(a.fecha) : a.fecha }));
  }

  const result = await getArriendosCollection().insertOne(doc);
  const ms = Number((Number(process.hrtime.bigint() - start) / 1e6).toFixed(2));
  res.status(201).json({ ok: true, source: 'mongodb', ms, insertedId: result.insertedId, result });
}));

app.patch('/api/nosql/arriendos/:id/finalizar', withLatency(async (req, res, start) => {
  if (!mongoDb) return sendMongoUnavailable(res, start);

  const id = Number(req.params.id);
  if (!Number.isFinite(id)) {
    const ms = Number((Number(process.hrtime.bigint() - start) / 1e6).toFixed(2));
    return res.status(400).json({ ok: false, ms, error: 'El id debe ser numérico' });
  }

  const body = req.body || {};
  const ahora = new Date();
  const pago = body.pago || {
    fecha: ahora,
    monto: Number(body.monto ?? 0),
    medio: body.medio || 'TRANSFERENCIA',
    referencia: body.referencia || `FIN-${id}-${Date.now()}`,
  };
  if (typeof pago.fecha === 'string') pago.fecha = new Date(pago.fecha);

  const auditoria = body.auditoria || {
    fecha: ahora,
    usuario: body.usuario || 'api_rest',
    accion: 'FINALIZACION',
    detalle: body.detalle || `Arriendo ${id} finalizado vía API`,
    monto: Number(body.monto ?? pago.monto ?? 0),
  };
  if (typeof auditoria.fecha === 'string') auditoria.fecha = new Date(auditoria.fecha);

  const setFields = {
    estado: 'FINALIZADO',
    fecha_devolucion: body.fecha_devolucion ? new Date(body.fecha_devolucion) : ahora,
    ...(body.costo ? { costo: body.costo } : {}),
    ...(body.observaciones ? { observaciones: body.observaciones } : {}),
  };

  const result = await getArriendosCollection().updateOne(
    { _id: id },
    {
      $set: setFields,
      $push: { pagos: pago, auditoria: auditoria },
    }
  );

  const doc = await getArriendosCollection().findOne({ _id: id });
  const ms = Number((Number(process.hrtime.bigint() - start) / 1e6).toFixed(2));

  if (result.matchedCount === 0) {
    return res.status(404).json({ ok: false, source: 'mongodb', ms, error: `Arriendo ${id} no encontrado`, result });
  }

  res.json({ ok: true, source: 'mongodb', ms, result, arriendo: doc });
}));

app.delete('/api/nosql/arriendos/:id', withLatency(async (req, res, start) => {
  if (!mongoDb) return sendMongoUnavailable(res, start);

  const id = Number(req.params.id);
  if (!Number.isFinite(id)) {
    const ms = Number((Number(process.hrtime.bigint() - start) / 1e6).toFixed(2));
    return res.status(400).json({ ok: false, ms, error: 'El id debe ser numérico' });
  }

  const result = await getArriendosCollection().deleteOne({ _id: id });
  const ms = Number((Number(process.hrtime.bigint() - start) / 1e6).toFixed(2));

  if (result.deletedCount === 0) {
    return res.status(404).json({ ok: false, source: 'mongodb', ms, error: `Arriendo ${id} no encontrado`, result });
  }

  res.json({ ok: true, source: 'mongodb', ms, deletedId: id, result });
}));

// ---------------------------------------------------------------------------
// 404 + error handler (la API no debe caerse)
// ---------------------------------------------------------------------------
app.use((req, res) => {
  res.status(404).json({ ok: false, error: 'Endpoint no encontrado', path: req.originalUrl });
});

app.use((err, _req, res, _next) => {
  console.error('[error]', err);
  res.status(500).json({ ok: false, error: err.message || 'Error interno' });
});

// ---------------------------------------------------------------------------
// Bootstrap
// ---------------------------------------------------------------------------
async function start() {
  await Promise.allSettled([connectMongo(), connectOracle()]);

  const server = app.listen(PORT, () => {
    console.log(`[api] Truck Rental API escuchando en http://localhost:${PORT}`);
    console.log(`[api] Estado inicial -> mongo:${mongoStatus.connected ? 'ok' : 'down'} oracle:${oracleStatus.connected ? 'ok' : 'down'}`);
  });

  const shutdown = async (signal) => {
    console.log(`\n[api] Recibido ${signal}, cerrando...`);
    server.close();
    try { if (mongoClient) await mongoClient.close(); } catch (_) {}
    try { if (oraclePool) await oraclePool.close(0); } catch (_) {}
    process.exit(0);
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

start().catch((err) => {
  console.error('[fatal] No se pudo iniciar la API:', err);
  process.exit(1);
});
