// ============================================================
// Truck Rental · BDY1103 · Operaciones CRUD (MongoDB / mongosh)
// Ejecutar con: mongosh --file 03_crud_operaciones.js
// Base: truck_rental (colección arriendos con $jsonSchema)
// ============================================================

const bd = db.getSiblingDB("truck_rental");
const ahora = new Date();

print("\n=== CREATE: insertOne arriendo de prueba (_id: 999) ===");
// Limpieza previa para permitir re-ejecución del script
bd.arriendos.deleteOne({ _id: 999 });

const arriendoPrueba = {
  _id: 999,
  cliente: {
    _id: 10639521,
    documento: "10.639.521-0",
    nombre: "MIGUEL ANGEL UVAL RIQUELME",
    categoria: "VIP / FRECUENTE"
  },
  camion: {
    _id: "AA1001",
    tipo: "Tradicional 6 Toneladas",
    marca: "Toyota",
    valor_dia: 23000
  },
  fecha_inicio: ahora,
  fecha_devolucion: new Date(ahora.getTime() + 5 * 24 * 60 * 60 * 1000),
  dias: 5,
  dias_solicitados: 5,
  estado: "EN_CURSO",
  costo: {
    base: 115000,
    descuento_pct: 0,
    descuento: 0,
    total: 115000,
    moneda: "CLP"
  },
  pagos: [],
  auditoria: [
    {
      fecha: ahora,
      usuario: "operador_prueba",
      accion: "CREACION",
      detalle: "Arriendo de prueba creado por 03_crud_operaciones.js",
      monto: 115000
    }
  ],
  observaciones: "Registro de prueba CRUD"
};

printjson(bd.arriendos.insertOne(arriendoPrueba));

print("\n=== READ: find arriendos EN_CURSO ===");
printjson(
  bd.arriendos
    .find(
      { estado: "EN_CURSO" },
      { _id: 1, "cliente.nombre": 1, "camion._id": 1, estado: 1, "costo.total": 1, fecha_inicio: 1 }
    )
    .sort({ fecha_inicio: -1 })
    .toArray()
);

print("\n=== READ: aggregate ingresos y conteo por estado ===");
printjson(
  bd.arriendos
    .aggregate([
      {
        $group: {
          _id: "$estado",
          cantidad: { $sum: 1 },
          ingresos_total: { $sum: "$costo.total" },
          ticket_promedio: { $avg: "$costo.total" }
        }
      },
      { $sort: { cantidad: -1 } }
    ])
    .toArray()
);

print("\n=== UPDATE: updateOne _id:999 -> FINALIZADO + $push pagos/auditoria + $set ===");
printjson(
  bd.arriendos.updateOne(
    { _id: 999 },
    {
      $set: {
        estado: "FINALIZADO",
        fecha_devolucion: ahora,
        "costo.descuento_pct": 0.05,
        "costo.descuento": 5750,
        "costo.total": 109250
      },
      $push: {
        pagos: {
          fecha: ahora,
          monto: 109250,
          medio: "TRANSFERENCIA",
          referencia: "TRF-999"
        },
        auditoria: {
          fecha: ahora,
          usuario: "operador_prueba",
          accion: "FINALIZACION",
          detalle: "Arriendo de prueba finalizado y pagado",
          monto: 109250
        }
      }
    }
  )
);

print("\n=== Documento _id:999 tras UPDATE ===");
printjson(bd.arriendos.findOne({ _id: 999 }));

print("\n=== DELETE: deleteOne _id:999 ===");
printjson(bd.arriendos.deleteOne({ _id: 999 }));

print("\n=== Verificación post-delete (debe ser null) ===");
printjson(bd.arriendos.findOne({ _id: 999 }));
