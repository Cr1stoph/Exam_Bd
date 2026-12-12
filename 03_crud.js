// ============================================================
// EVALUACIÓN PARCIAL N° 3 · BDY1103 · MongoDB
// Truck Rental · Demostración de operaciones CRUD
// Ejecutar después de 02_carga_datos.js
// ============================================================
const bd = db.getSiblingDB("truck_rental");
const ahora = new Date("2026-11-24T10:00:00Z");

print("\n================ CREATE ================");

const clientePrueba = {
  _id: 99999999,
  documento: { tipo: "RUN", numero: 99999999, dv: "9", formateado: "99.999.999-9" },
  nombre: { pnombre: "CLIENTE", snombre: "DE", appaterno: "PRUEBA", apmaterno: "CRUD",
            completo: "CLIENTE DE PRUEBA CRUD" },
  direccion: { calle: "AV. PRUEBA 123", comuna_id: 80, comuna: "Las Condes" },
  contacto: { celular: 999999999, fono_fijo: null },
  perfil: { renta: 500000, fecha_nacimiento: ISODate("1990-01-01T00:00:00Z"),
            tipo_cliente: { codigo: "A", nombre: "Socio" }, estado_civil: "SOLTERO" },
  estadisticas: { arriendos_total: 0, arriendos_finalizados: 0, arriendos_activos: 0,
                  arriendos_reservados: 0, monto_total: 0, ticket_promedio: 0,
                  ultima_renta: null, categoria: "OCASIONAL / NUEVO", actualizado_en: ahora },
  etiquetas: []
};
printjson(bd.clientes.insertOne(clientePrueba));

const arriendosPrueba = [
  {
    _id: 9001,
    cliente: { _id: 99999999, documento: "99.999.999-9", nombre: "CLIENTE DE PRUEBA CRUD",
               categoria: "OCASIONAL / NUEVO" },
    camion: { _id: "BT1002", tipo: "Frigorífico", marca: "WMW", valor_dia: 24000 },
    fecha_inicio: ISODate("2026-11-20T00:00:00Z"),
    fecha_devolucion: ISODate("2026-11-25T00:00:00Z"),
    dias: 5, dias_solicitados: 5, estado: "EN_CURSO",
    costo: { base: 120000, descuento_pct: 0, descuento: 0, total: 120000, moneda: "CLP" },
    pagos: [],
    auditoria: [{ fecha: ahora, usuario: "app_truck_rental", accion: "CREACION",
                  detalle: "Registro de prueba CRUD", monto: 120000 }],
    observaciones: "Registro de prueba para operaciones CRUD"
  },
  {
    _id: 9002,
    cliente: { _id: 99999999, documento: "99.999.999-9", nombre: "CLIENTE DE PRUEBA CRUD",
               categoria: "OCASIONAL / NUEVO" },
    camion: { _id: "TY1003", tipo: "Tradicional 6 Toneladas", marca: "Toyota", valor_dia: 35000 },
    fecha_inicio: ISODate("2026-12-01T00:00:00Z"),
    fecha_devolucion: ISODate("2026-12-08T00:00:00Z"),
    dias: 7, dias_solicitados: 7, estado: "RESERVADO",
    costo: { base: 245000, descuento_pct: 0, descuento: 0, total: 245000, moneda: "CLP" },
    pagos: [],
    auditoria: [{ fecha: ahora, usuario: "app_truck_rental", accion: "CREACION",
                  detalle: "Reserva de prueba CRUD", monto: 245000 }],
    observaciones: "Reserva de prueba para operaciones CRUD"
  }
];
printjson(bd.arriendos.insertMany(arriendosPrueba));

print("\n================ READ ================");

print("Cliente creado:");
printjson(bd.clientes.findOne({ _id: 99999999 }));

print("Camiones frigoríficos con tarifa <= 25.000:");
printjson(bd.camiones.find(
  { "tipo.codigo": "B", "tarifas.valor_dia": { $lte: 25000 } },
  { _id: 1, "tipo.nombre": 1, "tarifas.valor_dia": 1, estado: 1 }
).toArray());

print("Arriendos con pago por transferencia (primeros 2):");
printjson(bd.arriendos.find(
  { "pagos.medio": "TRANSFERENCIA" },
  { _id: 1, "cliente.nombre": 1, "costo.total": 1, "pagos.medio": 1 }
).limit(2).toArray());

print("Arriendo 9001 con datos actuales del cliente (referencia + snapshot):");
printjson(bd.arriendos.aggregate([
  { $match: { _id: 9001 } },
  { $lookup: { from: "clientes", localField: "cliente._id", foreignField: "_id", as: "cliente_actual" } },
  { $unwind: "$cliente_actual" },
  { $project: {
      _id: 1,
      cliente_snapshot: "$cliente.nombre",
      cliente_actual: "$cliente_actual.nombre.completo",
      categoria_actual: "$cliente_actual.estadisticas.categoria",
      total: "$costo.total"
  } }
]).toArray());

print("\n================ UPDATE ================");

const actRenta = bd.arriendos.updateOne(
  { _id: 9001 },
  {
    $set: {
      estado: "FINALIZADO",
      fecha_devolucion: ISODate("2026-11-25T00:00:00Z"),
      "costo.descuento_pct": 0.05,
      "costo.descuento": 6000,
      "costo.total": 114000
    },
    $push: {
      pagos: { fecha: ahora, monto: 114000, medio: "TARJETA", referencia: "PAG-9001" },
      auditoria: { fecha: ahora, usuario: "operador_ventas", accion: "FINALIZACION",
                   detalle: "Devolución y cierre del contrato de prueba", monto: 114000 }
    }
  }
);
print("Cierre de arriendo 9001:");
printjson(actRenta);

const actCliente = bd.clientes.updateOne(
  { _id: 99999999 },
  {
    $inc: { "estadisticas.arriendos_total": 1, "estadisticas.arriendos_finalizados": 1,
            "estadisticas.monto_total": 114000 },
    $set: { "estadisticas.ticket_promedio": 114000, "estadisticas.ultima_renta": ahora,
            "estadisticas.actualizado_en": ahora },
    $addToSet: { etiquetas: "CRUD" }
  }
);
print("Actualización de estadísticas del cliente:");
printjson(actCliente);

print("Actualización masiva de observaciones en registros de prueba:");
printjson(bd.arriendos.updateMany(
  { _id: { $in: [9001, 9002] } },
  { $set: { observaciones: "Actualización masiva de prueba" } }
));

print("Eliminación del campo observaciones en el arriendo 9002:");
printjson(bd.arriendos.updateOne({ _id: 9002 }, { $unset: { observaciones: "" } }));

print("Arriendo 9001 después de actualizar:");
printjson(bd.arriendos.findOne({ _id: 9001 }, { _id: 1, estado: 1, costo: 1, pagos: 1, auditoria: 1 }));

print("\n================ DELETE ================");

print("Documento a eliminar (verificación previa):");
printjson(bd.arriendos.findOne({ _id: 9001 }, { _id: 1, estado: 1, "cliente.nombre": 1 }));

print("deleteOne del arriendo 9001:");
printjson(bd.arriendos.deleteOne({ _id: 9001 }));

print("deleteMany de los arriendos de prueba restantes:");
printjson(bd.arriendos.deleteMany({ _id: { $in: [9002] } }));

print("deleteOne del cliente de prueba:");
printjson(bd.clientes.deleteOne({ _id: 99999999 }));

print("Conteos finales:");
printjson({ clientes: bd.clientes.countDocuments(), camiones: bd.camiones.countDocuments(),
            arriendos: bd.arriendos.countDocuments() });
