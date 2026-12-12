// ============================================================
// EVALUACIÓN PARCIAL N° 3 · BDY1103 · MongoDB
// Truck Rental · Creación de base de datos, validadores e índices
// Ejecutar con: mongosh --file 01_creacion.js
// ============================================================
const bd = db.getSiblingDB("truck_rental");
bd.dropDatabase();

// ---------- COLECCIÓN: clientes ----------
bd.createCollection("clientes", {
  validator: { $jsonSchema: {
    bsonType: "object",
    required: ["_id","documento","nombre","direccion","contacto","perfil","estadisticas"],
    properties: {
      _id: { bsonType: "number", description: "RUN del cliente (sin dígito verificador)" },
      documento: { bsonType: "object", required: ["tipo","numero","dv","formateado"],
        properties: { tipo: { bsonType: "string" }, numero: { bsonType: "number" },
                      dv: { bsonType: "string" }, formateado: { bsonType: "string" } } },
      nombre: { bsonType: "object", required: ["pnombre","appaterno","apmaterno","completo"],
        properties: { pnombre: { bsonType: "string" }, snombre: { bsonType: ["string","null"] },
                      appaterno: { bsonType: "string" }, apmaterno: { bsonType: "string" },
                      completo: { bsonType: "string" } } },
      direccion: { bsonType: "object", required: ["calle","comuna"],
        properties: { calle: { bsonType: "string" }, comuna_id: { bsonType: ["number","null"] },
                      comuna: { bsonType: ["string","null"] } } },
      contacto: { bsonType: "object", properties: {
        celular: { bsonType: ["number","null"] }, fono_fijo: { bsonType: ["number","null"] } } },
      perfil: { bsonType: "object", required: ["renta","tipo_cliente","estado_civil"],
        properties: { renta: { bsonType: "number" },
          fecha_nacimiento: { bsonType: ["date","null"] },
          tipo_cliente: { bsonType: "object", required: ["codigo","nombre"],
            properties: { codigo: { bsonType: "string" }, nombre: { bsonType: "string" } } },
          estado_civil: { bsonType: ["string","null"] } } },
      estadisticas: { bsonType: "object", required: ["arriendos_total","monto_total","categoria"],
        properties: {
          arriendos_total: { bsonType: "number" }, arriendos_finalizados: { bsonType: "number" },
          arriendos_activos: { bsonType: "number" }, arriendos_reservados: { bsonType: "number" },
          monto_total: { bsonType: "number" }, ticket_promedio: { bsonType: "number" },
          ultima_renta: { bsonType: ["date","null"] },
          categoria: { enum: ["VIP / FRECUENTE","REGULAR","OCASIONAL / NUEVO"] },
          actualizado_en: { bsonType: "date" } } },
      etiquetas: { bsonType: "array", items: { bsonType: "string" } }
    }
  } },
  validationLevel: "strict",
  validationAction: "error"
});

// ---------- COLECCIÓN: camiones ----------
bd.createCollection("camiones", {
  validator: { $jsonSchema: {
    bsonType: "object",
    required: ["_id","color","anio","tipo","marca","tarifas","estado","kilometraje","mantenciones"],
    properties: {
      _id: { bsonType: "string", description: "Patente del camión" },
      color: { bsonType: "string" }, motor: { bsonType: "string" },
      anio: { bsonType: "number" },
      tipo: { bsonType: "object", required: ["codigo","nombre","capacidad_ton"],
        properties: { codigo: { bsonType: "string" }, nombre: { bsonType: "string" },
                      capacidad_ton: { bsonType: "number" } } },
      marca: { bsonType: "object", required: ["id","nombre"],
        properties: { id: { bsonType: "number" }, nombre: { bsonType: "string" } } },
      tarifas: { bsonType: "object", required: ["valor_dia","moneda"],
        properties: { valor_dia: { bsonType: "number" },
                      garantia_dia: { bsonType: ["number","null"] },
                      moneda: { bsonType: "string" } } },
      responsable: { bsonType: ["object","null"], properties: {
        run: { bsonType: "number" }, nombre: { bsonType: "string" } } },
      estado: { enum: ["DISPONIBLE","ARRENDADO","MANTENCION"] },
      kilometraje: { bsonType: "number" },
      mantenciones: { bsonType: "array", items: { bsonType: "object",
        required: ["fecha","tipo","costo"],
        properties: { fecha: { bsonType: "date" }, tipo: { bsonType: "string" },
                      kilometraje: { bsonType: "number" }, costo: { bsonType: "number" },
                      taller: { bsonType: "string" } } } },
      ultima_mantencion: { bsonType: ["date","null"] },
      creado_en: { bsonType: "date" }
    }
  } },
  validationLevel: "strict",
  validationAction: "error"
});

// ---------- COLECCIÓN: arriendos ----------
bd.createCollection("arriendos", {
  validator: { $jsonSchema: {
    bsonType: "object",
    required: ["_id","cliente","camion","fecha_inicio","fecha_devolucion","dias","estado","costo","pagos","auditoria"],
    properties: {
      _id: { bsonType: "number" },
      cliente: { bsonType: "object", required: ["_id","documento","nombre","categoria"],
        properties: { _id: { bsonType: "number" }, documento: { bsonType: "string" },
                      nombre: { bsonType: "string" }, categoria: { bsonType: "string" } } },
      camion: { bsonType: "object", required: ["_id","tipo","valor_dia"],
        properties: { _id: { bsonType: "string" }, tipo: { bsonType: "string" },
                      marca: { bsonType: "string" }, valor_dia: { bsonType: "number" } } },
      fecha_inicio: { bsonType: "date" }, fecha_devolucion: { bsonType: "date" },
      dias: { bsonType: "number" }, dias_solicitados: { bsonType: "number" },
      estado: { enum: ["RESERVADO","EN_CURSO","FINALIZADO","CANCELADO","EN_MORA"] },
      costo: { bsonType: "object", required: ["base","descuento_pct","descuento","total","moneda"],
        properties: { base: { bsonType: "number" }, descuento_pct: { bsonType: "number" },
                      descuento: { bsonType: "number" }, total: { bsonType: "number" },
                      moneda: { bsonType: "string" } } },
      pagos: { bsonType: "array", items: { bsonType: "object", required: ["fecha","monto","medio"],
        properties: { fecha: { bsonType: "date" }, monto: { bsonType: "number" },
                      medio: { enum: ["EFECTIVO","TARJETA","TRANSFERENCIA"] },
                      referencia: { bsonType: "string" } } } },
      auditoria: { bsonType: "array", items: { bsonType: "object", required: ["fecha","usuario","accion"],
        properties: { fecha: { bsonType: "date" }, usuario: { bsonType: "string" },
                      accion: { bsonType: "string" }, detalle: { bsonType: "string" },
                      monto: { bsonType: "number" } } } },
      observaciones: { bsonType: "string" }
    }
  } },
  validationLevel: "strict",
  validationAction: "error"
});

// ---------- COLECCIÓN: tipos_camion ----------
bd.createCollection("tipos_camion", {
  validator: { $jsonSchema: {
    bsonType: "object",
    required: ["_id","nombre","capacidad_ton","tarifa_referencia"],
    properties: {
      _id: { bsonType: "string" }, nombre: { bsonType: "string" },
      capacidad_ton: { bsonType: "number" }, tarifa_referencia: { bsonType: "number" },
      licencia: { bsonType: "string" }, descripcion: { bsonType: "string" }
    }
  } },
  validationLevel: "strict",
  validationAction: "error"
});

// ---------- ÍNDICES ----------
bd.clientes.createIndex({ "documento.numero": 1 }, { unique: true });
bd.clientes.createIndex({ "perfil.tipo_cliente.codigo": 1 });
bd.clientes.createIndex({ "estadisticas.categoria": 1 });
bd.clientes.createIndex({ "nombre.completo": "text" }, { default_language: "spanish" });

bd.camiones.createIndex({ "tipo.codigo": 1 });
bd.camiones.createIndex({ estado: 1 });
bd.camiones.createIndex({ "tarifas.valor_dia": 1 });

bd.arriendos.createIndex({ "camion._id": 1, fecha_inicio: -1 });
bd.arriendos.createIndex({ "cliente._id": 1, fecha_inicio: -1 });
bd.arriendos.createIndex({ estado: 1, fecha_inicio: -1 });
bd.arriendos.createIndex({ fecha_inicio: -1 });

bd.tipos_camion.createIndex({ nombre: 1 });

print("Base de datos truck_rental creada.");
print("Colecciones: " + bd.getCollectionNames().sort().join(", "));
