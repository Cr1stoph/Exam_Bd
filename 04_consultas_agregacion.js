// ============================================================
// EVALUACIÓN PARCIAL N° 3 · BDY1103 · MongoDB
// Truck Rental · Consultas de negocio, agregaciones e índices
// Ejecutar después de 02_carga_datos.js (03_crud.js deja la base limpia)
// ============================================================
const bd = db.getSiblingDB("truck_rental");
const desde2026 = ISODate("2026-01-01T00:00:00Z");
const hasta2026 = ISODate("2026-12-31T23:59:59Z");

print("\n=== 1. INGRESOS POR TIPO DE CAMIÓN (arriendos finalizados) ===");
printjson(bd.arriendos.aggregate([
  { $match: { estado: "FINALIZADO" } },
  { $group: {
      _id: "$camion.tipo",
      arriendos: { $sum: 1 },
      ingresos: { $sum: "$costo.total" },
      ticket_promedio: { $avg: "$costo.total" }
  } },
  { $sort: { ingresos: -1 } }
]).toArray());

print("\n=== 2. TOP 5 CLIENTES POR INGRESOS ===");
printjson(bd.arriendos.aggregate([
  { $match: { estado: "FINALIZADO" } },
  { $group: {
      _id: { run: "$cliente._id", nombre: "$cliente.nombre" },
      arriendos: { $sum: 1 },
      total: { $sum: "$costo.total" }
  } },
  { $sort: { total: -1 } },
  { $limit: 5 }
]).toArray());

print("\n=== 3. INGRESOS MENSUALES (2025-2026) ===");
printjson(bd.arriendos.aggregate([
  { $match: { estado: "FINALIZADO" } },
  { $group: {
      _id: { $dateToString: { format: "%Y-%m", date: "$fecha_inicio", timezone: "America/Santiago" } },
      arriendos: { $sum: 1 },
      ingresos: { $sum: "$costo.total" }
  } },
  { $sort: { _id: 1 } }
]).toArray());

print("\n=== 4. OCUPACIÓN DE FLOTA 2026 (top 5 camiones) ===");
printjson(bd.arriendos.aggregate([
  { $match: { fecha_inicio: { $lte: hasta2026 }, fecha_devolucion: { $gte: desde2026 } } },
  { $group: {
      _id: "$camion._id",
      dias_arrendados: { $sum: "$dias" },
      arriendos: { $sum: 1 },
      ingresos: { $sum: "$costo.total" }
  } },
  { $lookup: { from: "camiones", localField: "_id", foreignField: "_id", as: "camion" } },
  { $unwind: "$camion" },
  { $project: {
      patente: "$_id",
      tipo: "$camion.tipo.nombre",
      dias_arrendados: 1,
      arriendos: 1,
      ingresos: 1,
      ocupacion_pct: { $round: [ { $multiply: [ { $divide: ["$dias_arrendados", 365] }, 100 ] }, 1 ] }
  } },
  { $sort: { ocupacion_pct: -1, ingresos: -1 } },
  { $limit: 5 }
]).toArray());

print("\n=== 5. CLIENTES POR CATEGORÍA ===");
printjson(bd.clientes.aggregate([
  { $group: {
      _id: "$estadisticas.categoria",
      clientes: { $sum: 1 },
      monto_historico: { $sum: "$estadisticas.monto_total" }
  } },
  { $sort: { monto_historico: -1 } }
]).toArray());

print("\n=== 6. PAGOS POR MEDIO (arriendos finalizados) ===");
printjson(bd.arriendos.aggregate([
  { $match: { estado: "FINALIZADO" } },
  { $unwind: "$pagos" },
  { $group: {
      _id: "$pagos.medio",
      operaciones: { $sum: 1 },
      monto: { $sum: "$pagos.monto" }
  } },
  { $sort: { monto: -1 } }
]).toArray());

print("\n=== 7. ARRIENDOS RECIENTES CON DATOS ACTUALES DEL CLIENTE ($lookup) ===");
printjson(bd.arriendos.aggregate([
  { $sort: { fecha_inicio: -1 } },
  { $limit: 5 },
  { $lookup: { from: "clientes", localField: "cliente._id", foreignField: "_id", as: "cliente_actual" } },
  { $unwind: "$cliente_actual" },
  { $project: {
      _id: 1,
      fecha_inicio: 1,
      cliente_snapshot: "$cliente.nombre",
      cliente_actual: "$cliente_actual.nombre.completo",
      categoria: "$cliente_actual.estadisticas.categoria",
      total: "$costo.total"
  } }
]).toArray());

print("\n=== 8. FLOTA SIN ARRIENDOS REGISTRADOS ===");
printjson(bd.camiones.aggregate([
  { $lookup: { from: "arriendos", localField: "_id", foreignField: "camion._id", as: "arriendos" } },
  { $match: { arriendos: { $size: 0 } } },
  { $project: { _id: 0, patente: "$_id", tipo: "$tipo.nombre", estado: 1 } }
]).toArray());

print("\n=== 9. TABLERO RESUMEN CON $facet ===");
printjson(bd.arriendos.aggregate([
  { $facet: {
      resumen: [
        { $group: { _id: null, arriendos: { $sum: 1 }, monto_total: { $sum: "$costo.total" },
                     ticket_promedio: { $avg: "$costo.total" } } }
      ],
      por_estado: [
        { $group: { _id: "$estado", arriendos: { $sum: 1 }, monto: { $sum: "$costo.total" } } },
        { $sort: { arriendos: -1 } }
      ],
      por_tipo: [
        { $group: { _id: "$camion.tipo", arriendos: { $sum: 1 }, monto: { $sum: "$costo.total" } } },
        { $sort: { monto: -1 } }
      ]
  } }
]).toArray());

print("\n=== 10. VISTA vw_resumen_flota ===");
try { bd.createView("vw_resumen_flota", "camiones", [
  { $lookup: { from: "arriendos", localField: "_id", foreignField: "camion._id", as: "arriendos" } },
  { $project: {
      patente: "$_id",
      tipo: "$tipo.nombre",
      estado: 1,
      valor_dia: "$tarifas.valor_dia",
      arriendos: { $size: "$arriendos" },
      ingresos: { $sum: { $map: {
          input: { $filter: { input: "$arriendos", as: "a", cond: { $eq: ["$$a.estado", "FINALIZADO"] } } },
          as: "a", in: "$$a.costo.total"
      } } }
  } }
]); } catch (e) { print("La vista ya existe."); }
printjson(bd.vw_resumen_flota.find({}, { _id: 0 }).sort({ ingresos: -1 }).limit(5).toArray());

print("\n=== 11. USO DE ÍNDICE (explain) ===");
const plan = bd.arriendos.find({
  "camion._id": "BT1002",
  fecha_inicio: { $gte: desde2026 }
}).explain("executionStats");
function buscarEtapaIndice(etapa) {
  if (!etapa) return null;
  if (etapa.stage === "IXSCAN") return etapa;
  return buscarEtapaIndice(etapa.inputStage) || buscarEtapaIndice(etapa.queryPlan);
}
const raiz = plan.queryPlanner.winningPlan.queryPlan || plan.queryPlanner.winningPlan;
const etapaIndice = buscarEtapaIndice(raiz) || raiz;
printjson({
  etapa: etapaIndice.stage,
  indices: etapaIndice.indexName || null,
  documentos_examinados: plan.executionStats.totalDocsExamined,
  documentos_devueltos: plan.executionStats.nReturned,
  tiempo_ms: plan.executionStats.executionTimeMillis
});
