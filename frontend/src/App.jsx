import { useEffect, useMemo, useState } from 'react';
import { api } from './api';

const fmt = (n) =>
  typeof n === 'number' && Number.isFinite(n) ? n.toLocaleString('es-CL') : n ?? '—';
const fmtMoney = (n) =>
  typeof n === 'number' && Number.isFinite(n)
    ? n.toLocaleString('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 })
    : n ?? '—';
const fmtDate = (v) => {
  if (!v) return '—';
  const d = new Date(v);
  return Number.isNaN(d.getTime()) ? String(v) : d.toLocaleString('es-CL');
};

function Badge({ kind, children }) {
  const styles = {
    oracle: 'bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/30',
    mongo: 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/30',
    neutral: 'bg-slate-500/15 text-slate-300 ring-1 ring-slate-500/30',
    ok: 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/30',
    bad: 'bg-rose-500/15 text-rose-300 ring-1 ring-rose-500/30',
    warn: 'bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/30',
  };
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide ${styles[kind] || styles.neutral}`}>
      {children}
    </span>
  );
}

function EngineBadge({ engine }) {
  if (engine === 'oracle') return <Badge kind="oracle">ORACLE SQL / PL-SQL</Badge>;
  if (engine === 'mongo') return <Badge kind="mongo">MONGODB NOSQL</Badge>;
  return <Badge kind="neutral">{engine}</Badge>;
}

function StatCard({ label, value, sub, engine }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
      <div className="mb-2 flex items-center justify-between gap-2">
        <p className="text-xs uppercase tracking-wider text-slate-400">{label}</p>
        {engine && <EngineBadge engine={engine} />}
      </div>
      <p className="text-2xl font-semibold text-white">{value}</p>
      {sub && <p className="mt-1 text-xs text-slate-400">{sub}</p>}
    </div>
  );
}

function Empty({ text }) {
  return <div className="rounded-xl border border-dashed border-slate-800 p-6 text-sm text-slate-400">{text}</div>;
}

function Table({ columns, rows, rowKey }) {
  return (
    <div className="overflow-auto rounded-xl border border-slate-800">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-slate-900/80 text-xs uppercase tracking-wider text-slate-400">
          <tr>
            {columns.map((c) => (
              <th key={c.key} className="whitespace-nowrap px-3 py-3">{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800 bg-slate-950/30">
          {rows.length === 0 ? (
            <tr><td className="px-3 py-6 text-slate-400" colSpan={columns.length}>Sin datos</td></tr>
          ) : rows.map((row, i) => (
            <tr key={rowKey ? rowKey(row, i) : i} className="hover:bg-slate-900/40">
              {columns.map((c) => (
                <td key={c.key} className="whitespace-nowrap px-3 py-2.5 text-slate-200">
                  {c.render ? c.render(row) : row[c.key] ?? '—'}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Section({ title, engine, action, children, subtitle }) {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4 md:p-5">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-semibold text-white">{title}</h2>
            {engine && <EngineBadge engine={engine} />}
          </div>
          {subtitle && <p className="mt-1 text-sm text-slate-400">{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

function JsonBox({ value }) {
  return (
    <pre className="overflow-auto rounded-xl border border-slate-800 bg-slate-950 p-3 text-xs leading-relaxed text-slate-300">
      {JSON.stringify(value, null, 2)}
    </pre>
  );
}

const TABS = [
  { id: 'panel', label: '1. Panel Híbrido' },
  { id: 'oracle', label: '2. Oracle & PL/SQL' },
  { id: 'mongo', label: '3. MongoDB NoSQL (CRUD)' },
];

const defaultNewRental = () => {
  const now = new Date();
  const end = new Date(now.getTime() + 3 * 86400000);
  const id = Math.floor(Date.now() / 1000);
  return {
    _id: id,
    cliente: { _id: 10639521, documento: '10.639.521-0', nombre: 'MIGUEL ANGEL UVAL RIQUELME', categoria: 'VIP / FRECUENTE' },
    camion: { _id: 'AA1001', tipo: 'Tradicional 6 Toneladas', marca: 'Toyota', valor_dia: 23000 },
    fecha_inicio: now.toISOString(),
    fecha_devolucion: end.toISOString(),
    dias: 3,
    dias_solicitados: 3,
    estado: 'EN_CURSO',
    costo: { base: 69000, descuento_pct: 0, descuento: 0, total: 69000, moneda: 'CLP' },
    pagos: [],
    auditoria: [{ fecha: now.toISOString(), usuario: 'frontend_demo', accion: 'CREACION', detalle: 'Arriendo creado desde frontend', monto: 69000 }],
    observaciones: 'Creado desde Vista 3 (demo CRUD)',
  };
};

export default function App() {
  const [tab, setTab] = useState('panel');

  // Status / panel
  const [status, setStatus] = useState(null);
  const [statusMs, setStatusMs] = useState(null);
  const [stats, setStats] = useState(null);
  const [loadingPanel, setLoadingPanel] = useState(false);

  // Oracle view
  const [flota, setFlota] = useState(null);
  const [clientesCat, setClientesCat] = useState(null);
  const [auditoria, setAuditoria] = useState(null);
  const [loadingOracle, setLoadingOracle] = useState(false);
  const [runReporte, setRunReporte] = useState('10639521');
  const [tipoReporte, setTipoReporte] = useState('cliente');
  const [reporte, setReporte] = useState(null);
  const [runningReporte, setRunningReporte] = useState(false);

  // Mongo view
  const [searchRun, setSearchRun] = useState('');
  const [searchPatente, setSearchPatente] = useState('');
  const [arriendos, setArriendos] = useState([]);
  const [arriendosMeta, setArriendosMeta] = useState({ ms: null, total: 0 });
  const [loadingArriendos, setLoadingArriendos] = useState(false);
  const [newRental, setNewRental] = useState(JSON.stringify(defaultNewRental(), null, 2));
  const [createMsg, setCreateMsg] = useState(null);
  const [actionMsg, setActionMsg] = useState(null);

  const loadPanel = async () => {
    setLoadingPanel(true);
    const [s, st] = await Promise.all([api.status(), api.nosqlEstadisticas()]);
    setStatus(s);
    setStatusMs(s._clientMs ?? null);
    setStats(st);
    setLoadingPanel(false);
  };

  const loadOracle = async () => {
    setLoadingOracle(true);
    const [f, c, a] = await Promise.all([api.sqlFlota(), api.sqlClientesCategorias(), api.sqlAuditoria()]);
    setFlota(f);
    setClientesCat(c);
    setAuditoria(a);
    setLoadingOracle(false);
  };

  const loadArriendos = async (overrides = {}) => {
    setLoadingArriendos(true);
    const params = {
      run: overrides.run ?? searchRun,
      patente: overrides.patente ?? searchPatente,
    };
    const r = await api.nosqlArriendos(params);
    setArriendos(Array.isArray(r.arriendos) ? r.arriendos : []);
    setArriendosMeta({ ms: r.ms ?? r._clientMs ?? null, total: r.total ?? 0, error: r.error, ok: r.ok });
    setLoadingArriendos(false);
  };

  useEffect(() => { loadPanel(); }, []);
  useEffect(() => { if (tab === 'oracle' && !flota && !loadingOracle) loadOracle(); }, [tab]);
  useEffect(() => { if (tab === 'mongo') loadArriendos(); }, [tab]);

  // Búsqueda instantánea (debounce simple)
  useEffect(() => {
    if (tab !== 'mongo') return;
    const t = setTimeout(() => { loadArriendos({ run: searchRun, patente: searchPatente }); }, 350);
    return () => clearTimeout(t);
  }, [searchRun, searchPatente]);

  const oracleCounts = status?.oracle?.counts || {};
  const mongoCounts = status?.mongodb?.counts || {};
  const oracleUp = !!status?.oracle?.connected;
  const mongoUp = !!status?.mongodb?.connected;

  const comparison = useMemo(() => {
    const mongoMs = stats?.ms ?? stats?._clientMs ?? null;
    const oracleMs = flota?._clientMs ?? null; // cliente midió llamada SQL (si se cargó)
    return { mongoMs, oracleMs };
  }, [stats, flota]);

  const runReport = async () => {
    setRunningReporte(true);
    setReporte(null);
    const payload = tipoReporte === 'gerencial'
      ? { tipo: 'gerencial' }
      : { tipo: 'cliente', run: Number(runReporte) };
    const r = await api.sqlEjecutarReporte(payload);
    setReporte(r);
    setRunningReporte(false);
  };

  const createArriendo = async () => {
    setCreateMsg(null);
    let doc;
    try {
      doc = JSON.parse(newRental);
    } catch (e) {
      setCreateMsg({ ok: false, error: 'JSON inválido: ' + e.message });
      return;
    }
    const r = await api.nosqlCrearArriendo(doc);
    setCreateMsg(r);
    if (r.ok) {
      setNewRental(JSON.stringify(defaultNewRental(), null, 2));
      loadArriendos();
      loadPanel();
    }
  };

  const finalizarArriendo = async (id) => {
    const montoStr = window.prompt(`Monto del pago para arriendo ${id}:`, '69000');
    if (montoStr === null) return;
    const monto = Number(montoStr || 0);
    const medio = window.prompt('Medio de pago (EFECTIVO/TARJETA/TRANSFERENCIA):', 'TRANSFERENCIA') || 'TRANSFERENCIA';
    const r = await api.nosqlFinalizar(id, {
      monto,
      medio: medio.toUpperCase(),
      referencia: `WEB-${id}-${Date.now()}`,
      usuario: 'frontend_demo',
      detalle: `Finalizado desde frontend (pago ${medio.toUpperCase()})`,
    });
    setActionMsg(r);
    await loadArriendos();
    await loadPanel();
  };

  const eliminarArriendo = async (id) => {
    if (!window.confirm(`¿Eliminar arriendo ${id}? Esta acción ejecuta DELETE en MongoDB.`)) return;
    const r = await api.nosqlEliminar(id);
    setActionMsg(r);
    await loadArriendos();
    await loadPanel();
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-6 md:px-6">
        <header className="mb-6 flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-slate-400">BDY1103 · EVALUACIÓN PARCIAL N°3</p>
            <h1 className="mt-2 text-2xl font-bold text-white md:text-3xl">Truck Rental · Panel Híbrido</h1>
            <p className="mt-2 max-w-3xl text-sm text-slate-400">
              Frontend React conectado a la API REST (<span className="font-mono text-slate-300">{api.base}</span>) para demostrar
              persistencia y lógica en ambos motores.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <EngineBadge engine="oracle" />
              <EngineBadge engine="mongo" />
              <Badge kind={oracleUp ? 'ok' : 'bad'}>Oracle: {oracleUp ? 'ONLINE' : 'OFFLINE (fallback)'}</Badge>
              <Badge kind={mongoUp ? 'ok' : 'bad'}>MongoDB: {mongoUp ? 'ONLINE' : 'OFFLINE'}</Badge>
            </div>
          </div>
          <button
            onClick={() => { loadPanel(); if (tab === 'oracle') loadOracle(); if (tab === 'mongo') loadArriendos(); }}
            className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800"
          >
            Actualizar
          </button>
        </header>

        <nav className="mb-6 flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                tab === t.id ? 'bg-white text-slate-950' : 'border border-slate-800 bg-slate-900/50 text-slate-300 hover:bg-slate-900'
              }`}
            >
              {t.label}
            </button>
          ))}
        </nav>

        {tab === 'panel' && (
          <div className="space-y-5">
            <Section
              title="Salud de motores y conteos"
              subtitle="Estado en tiempo real desde /api/status. La API mantiene fallback si Oracle no está disponible."
              action={<Badge kind="neutral">latencia status: {statusMs != null ? `${statusMs} ms` : '—'}</Badge>}
            >
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                <StatCard label="Estado Oracle" value={oracleUp ? 'Conectado' : 'Sin conexión'} sub={status?.oracle?.connectString || '—'} engine="oracle" />
                <StatCard label="Estado MongoDB" value={mongoUp ? 'Conectado' : 'Sin conexión'} sub={status?.mongodb?.db || '—'} engine="mongo" />
                <StatCard label="Registros Oracle" value={oracleUp ? fmt((oracleCounts.camiones||0)+(oracleCounts.clientes||0)+(oracleCounts.arriendos||0)+(oracleCounts.auditoria||0)) : 'N/D'} sub={oracleUp ? `Camiones ${fmt(oracleCounts.camiones)} · Clientes ${fmt(oracleCounts.clientes)} · Arriendos ${fmt(oracleCounts.arriendos)} · Auditoría ${fmt(oracleCounts.auditoria)}` : (status?.oracle?.error || 'Fallback activo')} engine="oracle" />
                <StatCard label="Registros MongoDB" value={mongoUp ? fmt((mongoCounts.clientes||0)+(mongoCounts.camiones||0)+(mongoCounts.arriendos||0)) : 'N/D'} sub={`Clientes ${fmt(mongoCounts.clientes)} · Camiones ${fmt(mongoCounts.camiones)} · Arriendos ${fmt(mongoCounts.arriendos)}`} engine="mongo" />
              </div>
              {status?.oracle?.error && !oracleUp && (
                <div className="mt-4 rounded-xl border border-amber-500/20 bg-amber-500/5 p-3 text-sm text-amber-200">
                  <span className="font-semibold">Fallback Oracle activo:</span> {status.oracle.error}
                </div>
              )}
            </Section>

            <Section
              title="Comparativa de tiempos de respuesta"
              subtitle="MongoDB mide latencia del aggregate en el backend (ms). Oracle muestra latencia cliente de la última consulta SQL cargada (si está disponible)."
            >
              <div className="grid gap-4 md:grid-cols-3">
                <StatCard label="MongoDB /api/nosql/estadisticas" value={stats?.ms != null ? `${stats.ms} ms` : '—'} sub={stats?.ok ? 'Aggregate por estado ejecutado' : (stats?.error || 'Sin datos')} engine="mongo" />
                <StatCard label="Oracle /api/sql/flota (cliente)" value={comparison.oracleMs != null ? `${comparison.oracleMs} ms` : '—'} sub={flota?.ok ? 'Consulta SQL + funciones ejecutada' : 'Carga la Vista 2 o conecta Oracle'} engine="oracle" />
                <StatCard label="API /api/status (cliente)" value={statusMs != null ? `${statusMs} ms` : '—'} sub="Round-trip HTTP total" engine={null} />
              </div>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-4">
                  <div className="mb-2 flex items-center gap-2"><EngineBadge engine="mongo" /><span className="text-sm text-slate-300">Respuesta estadísticas</span></div>
                  <div className="h-3 overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full bg-emerald-400" style={{ width: `${Math.min(100, Math.max(4, (stats?.ms || 1) * 2))}%` }} />
                  </div>
                  <p className="mt-2 text-xs text-slate-400">{stats?.ms != null ? `${stats.ms} ms (backend)` : 'Sin medición'}</p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-4">
                  <div className="mb-2 flex items-center gap-2"><EngineBadge engine="oracle" /><span className="text-sm text-slate-300">Respuesta SQL (cliente)</span></div>
                  <div className="h-3 overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full bg-amber-400" style={{ width: `${Math.min(100, Math.max(4, (comparison.oracleMs || 1) / 2))}%` }} />
                  </div>
                  <p className="mt-2 text-xs text-slate-400">{comparison.oracleMs != null ? `${comparison.oracleMs} ms (cliente)` : 'Sin medición (Oracle offline o no cargado)'}</p>
                </div>
              </div>
            </Section>

            <Section
              title="Resumen estadístico (MongoDB aggregate)"
              engine="mongo"
              subtitle="Agrupación por estado desde /api/nosql/estadisticas ($group por estado)."
              action={<button onClick={loadPanel} className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-300 hover:bg-slate-800">{loadingPanel ? 'Cargando...' : 'Refrescar'}</button>}
            >
              {stats?.estadisticas?.length ? (
                <Table
                  columns={[
                    { key: '_id', label: 'Estado', render: (r) => <Badge kind={r._id === 'FINALIZADO' ? 'ok' : r._id === 'EN_CURSO' ? 'warn' : 'neutral'}>{r._id}</Badge> },
                    { key: 'cantidad', label: 'Cantidad', render: (r) => fmt(r.cantidad) },
                    { key: 'ingresos_total', label: 'Ingresos total', render: (r) => fmtMoney(r.ingresos_total) },
                    { key: 'ticket_promedio', label: 'Ticket promedio', render: (r) => fmtMoney(Math.round(r.ticket_promedio || 0)) },
                    { key: 'dias_promedio', label: 'Días prom.', render: (r) => (r.dias_promedio ?? 0).toFixed(1) },
                  ]}
                  rows={stats.estadisticas}
                  rowKey={(r) => r._id}
                />
              ) : (
                <Empty text={stats?.error ? `No se pudo cargar el aggregate: ${stats.error}` : 'Sin datos estadísticos.'} />
              )}
            </Section>
          </div>
        )}

        {tab === 'oracle' && (
          <div className="space-y-5">
            <Section
              title="Flota de camiones (SQL + funciones)"
              engine="oracle"
              subtitle="Consulta CAMION + FN_TOTAL_CAMIONES_REGISTRADOS() + FN_CALCULAR_COSTO_ESTIMADO(5, valor_arriendo_dia)."
              action={<button onClick={loadOracle} className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-300 hover:bg-slate-800">{loadingOracle ? 'Cargando...' : 'Refrescar'}</button>}
            >
              {flota?.ok ? (
                <>
                  <div className="mb-3 flex flex-wrap gap-2 text-sm text-slate-300">
                    <Badge kind="oracle">Total camiones registrados: {fmt(flota.total_camiones_registrados)}</Badge>
                    <Badge kind="neutral">Filas: {fmt(flota.camiones?.length || 0)}</Badge>
                  </div>
                  <Table
                    columns={[
                      { key: 'NRO_PATENTE', label: 'Patente' },
                      { key: 'NOMBRE_MARCA', label: 'Marca' },
                      { key: 'NOMBRE_TIPO_CAMION', label: 'Tipo' },
                      { key: 'ANIO', label: 'Año' },
                      { key: 'VALOR_ARRIENDO_DIA', label: 'Valor día', render: (r) => fmtMoney(r.VALOR_ARRIENDO_DIA) },
                      { key: 'COSTO_ESTIMADO_5_DIAS', label: 'Costo estimado 5 días (FN)', render: (r) => fmtMoney(r.COSTO_ESTIMADO_5_DIAS) },
                      { key: 'TOTAL_CAMIONES_REGISTRADOS', label: 'Total flota (FN)', render: (r) => fmt(r.TOTAL_CAMIONES_REGISTRADOS) },
                    ]}
                    rows={flota.camiones || []}
                    rowKey={(r) => r.NRO_PATENTE}
                  />
                </>
              ) : (
                <Empty text={flota?.error ? `Oracle no disponible / error: ${flota.error}` : 'Cargando flota...'} />
              )}
            </Section>

            <Section
              title="Clientes categorizados (Package PL/SQL)"
              engine="oracle"
              subtitle="Usa PKG_GESTION_CLIENTES.FN_CATEGORIZAR_CLIENTE(numrun_cli) en SELECT."
            >
              {clientesCat?.ok ? (
                <Table
                  columns={[
                    { key: 'NUMRUN_CLI', label: 'RUN', render: (r) => `${fmt(r.NUMRUN_CLI)}-${r.DVRUN_CLI || ''}` },
                    { key: 'NOMBRE', label: 'Cliente', render: (r) => [r.PNOMBRE_CLI, r.SNOMBRE_CLI, r.APPATERNO_CLI, r.APMATERNO_CLI].filter(Boolean).join(' ') },
                    { key: 'RENTA', label: 'Renta', render: (r) => fmtMoney(r.RENTA) },
                    { key: 'CATEGORIA', label: 'Categoría (FN package)', render: (r) => <Badge kind={r.CATEGORIA?.includes('VIP') ? 'ok' : r.CATEGORIA === 'REGULAR' ? 'warn' : 'neutral'}>{r.CATEGORIA}</Badge> },
                  ]}
                  rows={(clientesCat.clientes || []).slice(0, 20)}
                  rowKey={(r) => r.NUMRUN_CLI}
                />
              ) : (
                <Empty text={clientesCat?.error ? `Oracle no disponible / error: ${clientesCat.error}` : 'Cargando clientes...'} />
              )}
              {clientesCat?.ok && <p className="mt-2 text-xs text-slate-500">Mostrando 20 de {fmt(clientesCat.total)} clientes (demo).</p>}
            </Section>

            <Section
              title="Auditoría de arriendos (Trigger)"
              engine="oracle"
              subtitle="Registros insertados por TRG_AUDITORIA_ARRIENDO en AUDITORIA_ARRIENDO."
            >
              {auditoria?.ok ? (
                <Table
                  columns={[
                    { key: 'ID_AUDIT', label: 'ID Audit' },
                    { key: 'ID_ARRIENDO', label: 'ID Arriendo' },
                    { key: 'MONTO_REGISTRADO', label: 'Monto registrado', render: (r) => fmtMoney(r.MONTO_REGISTRADO) },
                    { key: 'FECHA_REGISTRO', label: 'Fecha registro', render: (r) => fmtDate(r.FECHA_REGISTRO) },
                    { key: 'USUARIO', label: 'Usuario' },
                  ]}
                  rows={(auditoria.auditoria || []).slice(0, 20)}
                  rowKey={(r) => r.ID_AUDIT}
                />
              ) : (
                <Empty text={auditoria?.error ? `Oracle no disponible / error: ${auditoria.error}` : 'Cargando auditoría...'} />
              )}
            </Section>

            <Section
              title="Consola PL/SQL (DBMS_OUTPUT en vivo)"
              engine="oracle"
              subtitle="Ejecuta PKG_GESTION_CLIENTES.PRC_PROCESAR_HISTORIAL_CLIENTE(:run) o PKG_TRUCK_RENTAL.PRC_GENERAR_REPORTE_GERENCIAL y muestra DBMS_OUTPUT."
            >
              <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr]">
                <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/40 p-4">
                  <label className="block text-sm text-slate-300">Tipo de reporte</label>
                  <div className="flex gap-2">
                    <button onClick={() => setTipoReporte('cliente')} className={`rounded-lg px-3 py-2 text-sm ${tipoReporte==='cliente' ? 'bg-amber-400 text-slate-950' : 'border border-slate-700 text-slate-300'}`}>Historial cliente (RUN)</button>
                    <button onClick={() => setTipoReporte('gerencial')} className={`rounded-lg px-3 py-2 text-sm ${tipoReporte==='gerencial' ? 'bg-amber-400 text-slate-950' : 'border border-slate-700 text-slate-300'}`}>Reporte gerencial</button>
                  </div>
                  <label className="block text-sm text-slate-300">RUN cliente (ej. 10639521)</label>
                  <input
                    value={runReporte}
                    onChange={(e) => setRunReporte(e.target.value)}
                    disabled={tipoReporte !== 'cliente'}
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white disabled:opacity-40"
                    placeholder="10639521"
                  />
                  <button
                    onClick={runReport}
                    disabled={runningReporte}
                    className="w-full rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400 disabled:opacity-50"
                  >
                    {runningReporte ? 'Ejecutando...' : 'Ejecutar procedimiento'}
                  </button>
                  <p className="text-xs text-slate-500">Endpoint: POST /api/sql/ejecutar-reporte</p>
                </div>
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <p className="text-sm font-medium text-slate-300">Salida DBMS_OUTPUT</p>
                    {reporte && <Badge kind={reporte.ok ? 'ok' : 'bad'}>{reporte.ok ? 'OK' : 'ERROR'}</Badge>}
                  </div>
                  <div className="min-h-[220px] overflow-auto rounded-xl border border-slate-800 bg-black p-4 font-mono text-xs leading-relaxed text-emerald-300">
                    {reporte?.dbms_output?.length ? (
                      reporte.dbms_output.map((line, i) => <div key={i}>{line || '\u00A0'}</div>)
                    ) : reporte?.error ? (
                      <div className="text-rose-300">{reporte.error}</div>
                    ) : (
                      <div className="text-slate-500">Ejecuta un procedimiento para ver la salida...</div>
                    )}
                  </div>
                  {reporte?.procedimiento && <p className="mt-2 text-xs text-slate-500">Procedimiento: {reporte.procedimiento}</p>}
                </div>
              </div>
            </Section>
          </div>
        )}

        {tab === 'mongo' && (
          <div className="space-y-5">
            <Section
              title="Buscador instantáneo de arriendos (NoSQL)"
              engine="mongo"
              subtitle="Filtra por RUN o Patente sobre documentos embebidos (cliente/camion snapshot). Muestra pagos y auditoría."
              action={<Badge kind="neutral">latencia: {arriendosMeta.ms != null ? `${arriendosMeta.ms} ms` : '—'} · {fmt(arriendosMeta.total)} resultados</Badge>}
            >
              <div className="mb-4 grid gap-3 md:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs uppercase tracking-wider text-slate-400">RUN cliente</label>
                  <input value={searchRun} onChange={(e) => setSearchRun(e.target.value)} placeholder="Ej: 10639521" className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white" />
                </div>
                <div>
                  <label className="mb-1 block text-xs uppercase tracking-wider text-slate-400">Patente</label>
                  <input value={searchPatente} onChange={(e) => setSearchPatente(e.target.value)} placeholder="Ej: AA1001" className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white" />
                </div>
                <div className="flex items-end gap-2">
                  <button onClick={() => { setSearchRun(''); setSearchPatente(''); }} className="rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-300 hover:bg-slate-800">Limpiar</button>
                  <button onClick={() => loadArriendos()} className="rounded-lg bg-emerald-500 px-3 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-400">{loadingArriendos ? 'Buscando...' : 'Buscar'}</button>
                </div>
              </div>

              {arriendosMeta.error && <div className="mb-3 rounded-lg border border-rose-500/20 bg-rose-500/5 p-3 text-sm text-rose-200">{arriendosMeta.error}</div>}
              {actionMsg && (
                <div className={`mb-3 rounded-lg border p-3 text-sm ${actionMsg.ok ? 'border-emerald-500/20 bg-emerald-500/5 text-emerald-200' : 'border-rose-500/20 bg-rose-500/5 text-rose-200'}`}>
                  {actionMsg.ok ? 'Operación exitosa.' : `Error: ${actionMsg.error || 'operación fallida'}`} {actionMsg.deletedId ? `(ID eliminado: ${actionMsg.deletedId})` : ''}
                </div>
              )}

              <div className="space-y-3">
                {arriendos.length === 0 ? (
                  <Empty text={loadingArriendos ? 'Cargando arriendos...' : 'No hay arriendos para el filtro seleccionado.'} />
                ) : arriendos.map((a) => (
                  <div key={a._id} className="rounded-xl border border-slate-800 bg-slate-950/40 p-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-sm text-slate-400">#{a._id}</span>
                          <Badge kind={a.estado === 'FINALIZADO' ? 'ok' : a.estado === 'EN_CURSO' ? 'warn' : a.estado === 'EN_MORA' ? 'bad' : 'neutral'}>{a.estado}</Badge>
                          <EngineBadge engine="mongo" />
                        </div>
                        <p className="mt-2 text-sm text-white">
                          <span className="text-slate-400">Cliente (snapshot):</span> {a.cliente?.nombre} <span className="text-slate-500">({a.cliente?.documento} · {a.cliente?.categoria})</span>
                        </p>
                        <p className="mt-1 text-sm text-slate-300">
                          <span className="text-slate-400">Camión (snapshot):</span> {a.camion?._id} · {a.camion?.tipo} · {a.camion?.marca} · {fmtMoney(a.camion?.valor_dia)}/día
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {fmtDate(a.fecha_inicio)} → {fmtDate(a.fecha_devolucion)} · {fmt(a.dias)} días · Total {fmtMoney(a.costo?.total)}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button onClick={() => finalizarArriendo(a._id)} className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300 hover:bg-emerald-500/20">Finalizar + pago (PATCH)</button>
                        <button onClick={() => eliminarArriendo(a._id)} className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs font-medium text-rose-300 hover:bg-rose-500/20">Eliminar (DELETE)</button>
                      </div>
                    </div>
                    <div className="mt-3 grid gap-3 md:grid-cols-2">
                      <div className="rounded-lg border border-slate-800 bg-slate-900/40 p-3">
                        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">Pagos (embebidos)</p>
                        {a.pagos?.length ? (
                          <ul className="space-y-1 text-xs text-slate-300">
                            {a.pagos.map((p, i) => (
                              <li key={i} className="flex justify-between gap-2 border-b border-slate-800/60 pb-1 last:border-0">
                                <span>{fmtDate(p.fecha)} · {p.medio}</span>
                                <span className="font-medium text-emerald-300">{fmtMoney(p.monto)}</span>
                              </li>
                            ))}
                          </ul>
                        ) : <p className="text-xs text-slate-500">Sin pagos registrados.</p>}
                      </div>
                      <div className="rounded-lg border border-slate-800 bg-slate-900/40 p-3">
                        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">Auditoría (embebida)</p>
                        {a.auditoria?.length ? (
                          <ul className="space-y-1 text-xs text-slate-300">
                            {a.auditoria.slice(-3).map((au, i) => (
                              <li key={i} className="border-b border-slate-800/60 pb-1 last:border-0">
                                <span className="text-slate-400">{fmtDate(au.fecha)}</span> · <span className="text-amber-200">{au.accion}</span> · {au.usuario}
                                {au.detalle ? <div className="text-slate-500">{au.detalle}</div> : null}
                              </li>
                            ))}
                          </ul>
                        ) : <p className="text-xs text-slate-500">Sin auditoría.</p>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Section>

            <Section
              title="Crear arriendo (POST)"
              engine="mongo"
              subtitle="Envía un documento JSON válido al esquema $jsonSchema. Puedes editar el JSON antes de crear."
              action={<button onClick={() => setNewRental(JSON.stringify(defaultNewRental(), null, 2))} className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-300 hover:bg-slate-800">Regenerar plantilla</button>}
            >
              <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
                <div>
                  <textarea
                    value={newRental}
                    onChange={(e) => setNewRental(e.target.value)}
                    className="min-h-[320px] w-full rounded-xl border border-slate-800 bg-black p-3 font-mono text-xs text-slate-200"
                    spellCheck={false}
                  />
                  <div className="mt-3 flex gap-2">
                    <button onClick={createArriendo} className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-400">Crear arriendo (POST)</button>
                  </div>
                </div>
                <div>
                  <p className="mb-2 text-sm font-medium text-slate-300">Respuesta / estado</p>
                  {createMsg ? <JsonBox value={createMsg} /> : <Empty text="Aún no se ha ejecutado una creación." />}
                  <p className="mt-3 text-xs text-slate-500">
                    Tip: el `_id` se regenera en la plantilla. El documento incluye campos requeridos por el validador (cliente, camion, fechas, costo, pagos, auditoria).
                  </p>
                </div>
              </div>
            </Section>
          </div>
        )}

        <footer className="mt-8 border-t border-slate-800 pt-4 text-xs text-slate-500">
          <p>Truck Rental · BDY1103 · Demo híbrida Oracle SQL/PL-SQL + MongoDB NoSQL. API: {api.base}</p>
        </footer>
      </div>
    </div>
  );
}
