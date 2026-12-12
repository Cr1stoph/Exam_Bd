// ============================================================
// EVALUACIÓN PARCIAL N° 3 · BDY1103 · MongoDB
// Truck Rental · Carga de datos de prueba
// Ejecutar después de 01_creacion.js
// ============================================================
const bd = db.getSiblingDB("truck_rental");

const tiposCamion = [
  {
    _id: "A",
    nombre: "Tradicional 6 Toneladas",
    capacidad_ton: 6,
    tarifa_referencia: 23000,
    licencia: "A4",
    descripcion: "Camión de carga general para distribución urbana."
  },
  {
    _id: "B",
    nombre: "Frigorífico",
    capacidad_ton: 8,
    tarifa_referencia: 24000,
    licencia: "A4",
    descripcion: "Carrocería isotérmica para cadena de frío."
  },
  {
    _id: "C",
    nombre: "Camión 3/4",
    capacidad_ton: 3,
    tarifa_referencia: 14500,
    licencia: "A3",
    descripcion: "Camión liviano para reparto de última milla."
  },
  {
    _id: "D",
    nombre: "Trailer",
    capacidad_ton: 30,
    tarifa_referencia: 60000,
    licencia: "A5",
    descripcion: "Semirremolque para carga de alto volumen."
  },
  {
    _id: "E",
    nombre: "Tolva",
    capacidad_ton: 12,
    tarifa_referencia: 37500,
    licencia: "A4",
    descripcion: "Carrocería basculante para áridos y materiales."
  }
];
const clientes = [
  {
    _id: 10639521,
    documento: {
      tipo: "RUN",
      numero: 10639521,
      dv: "0",
      formateado: "10.639.521-0"
    },
    nombre: {
      pnombre: "MIGUEL",
      snombre: "ANGEL",
      appaterno: "UVAL",
      apmaterno: "RIQUELME",
      completo: "MIGUEL ANGEL UVAL RIQUELME"
    },
    direccion: {
      calle: "SAN PABLO 7545 B/2 DPTO. 12",
      comuna_id: 85,
      comuna: "La Reina"
    },
    contacto: {
      celular: 55285702,
      fono_fijo: 26439756
    },
    perfil: {
      renta: 300000,
      fecha_nacimiento: ISODate("1971-08-18T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "VIUDO"
    },
    estadisticas: {
      arriendos_total: 5,
      arriendos_finalizados: 4,
      arriendos_activos: 0,
      arriendos_reservados: 1,
      monto_total: 1824100,
      ticket_promedio: 364820,
      ultima_renta: ISODate("2026-12-01T00:00:00Z"),
      categoria: "VIP / FRECUENTE",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 13074837,
    documento: {
      tipo: "RUN",
      numero: 13074837,
      dv: "1",
      formateado: "13.074.837-1"
    },
    nombre: {
      pnombre: "CESAR",
      snombre: "MAURICIO",
      appaterno: "AMENGUAL",
      apmaterno: "SALDIAS",
      completo: "CESAR MAURICIO AMENGUAL SALDIAS"
    },
    direccion: {
      calle: "PJE.CODORNICES 1550 V/EL RODEO",
      comuna_id: 86,
      comuna: "La Florida"
    },
    contacto: {
      celular: 8491680,
      fono_fijo: 22168405
    },
    perfil: {
      renta: 400000,
      fecha_nacimiento: ISODate("1989-08-31T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "SOLTERO"
    },
    estadisticas: {
      arriendos_total: 2,
      arriendos_finalizados: 0,
      arriendos_activos: 1,
      arriendos_reservados: 1,
      monto_total: 387600,
      ticket_promedio: 193800,
      ultima_renta: ISODate("2026-12-05T00:00:00Z"),
      categoria: "REGULAR",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12251882,
    documento: {
      tipo: "RUN",
      numero: 12251882,
      dv: "2",
      formateado: "12.251.882-2"
    },
    nombre: {
      pnombre: "CLAUDIO",
      snombre: null,
      appaterno: "MORICE",
      apmaterno: "DONOSO",
      completo: "CLAUDIO MORICE DONOSO"
    },
    direccion: {
      calle: "CHACALLUTA 9519",
      comuna_id: 87,
      comuna: "Maipú"
    },
    contacto: {
      celular: 95292190,
      fono_fijo: 22814948
    },
    perfil: {
      renta: 200000,
      fecha_nacimiento: ISODate("1957-08-18T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "CASADO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 10238830,
    documento: {
      tipo: "RUN",
      numero: 10238830,
      dv: "3",
      formateado: "10.238.830-3"
    },
    nombre: {
      pnombre: "JUAN",
      snombre: "MIGUEL",
      appaterno: "SOTO",
      apmaterno: "ARMAZAN",
      completo: "JUAN MIGUEL SOTO ARMAZAN"
    },
    direccion: {
      calle: "LOS MORELOS 803",
      comuna_id: 88,
      comuna: "Lo Barnechea"
    },
    contacto: {
      celular: null,
      fono_fijo: 25237022
    },
    perfil: {
      renta: 200000,
      fecha_nacimiento: ISODate("1966-08-17T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "VIUDO"
    },
    estadisticas: {
      arriendos_total: 2,
      arriendos_finalizados: 2,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 501600,
      ticket_promedio: 250800,
      ultima_renta: ISODate("2026-03-25T00:00:00Z"),
      categoria: "REGULAR",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12777063,
    documento: {
      tipo: "RUN",
      numero: 12777063,
      dv: "4",
      formateado: "12.777.063-4"
    },
    nombre: {
      pnombre: "PABLO",
      snombre: null,
      appaterno: "VILLENA",
      apmaterno: "CAVERO",
      completo: "PABLO VILLENA CAVERO"
    },
    direccion: {
      calle: "NAVIDAD 1345 SEC.LA PALMILLA",
      comuna_id: 89,
      comuna: "Macul"
    },
    contacto: {
      celular: 8152298,
      fono_fijo: 26234565
    },
    perfil: {
      renta: 600000,
      fecha_nacimiento: ISODate("1963-08-17T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "DIVORCIADO"
    },
    estadisticas: {
      arriendos_total: 2,
      arriendos_finalizados: 2,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 45600,
      ticket_promedio: 22800,
      ultima_renta: ISODate("2026-04-03T00:00:00Z"),
      categoria: "REGULAR",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12467572,
    documento: {
      tipo: "RUN",
      numero: 12467572,
      dv: "5",
      formateado: "12.467.572-5"
    },
    nombre: {
      pnombre: "MIGUEL",
      snombre: "ARTURO",
      appaterno: "RIQUELME",
      apmaterno: "BRIGNARDELLO",
      completo: "MIGUEL ARTURO RIQUELME BRIGNARDELLO"
    },
    direccion: {
      calle: "AMERICO VESPUCIO 1505 V/MEXICO",
      comuna_id: 92,
      comuna: "Puente Alto"
    },
    contacto: {
      celular: 85286676,
      fono_fijo: 25381416
    },
    perfil: {
      renta: 500000,
      fecha_nacimiento: ISODate("1964-08-19T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "VIUDO"
    },
    estadisticas: {
      arriendos_total: 3,
      arriendos_finalizados: 2,
      arriendos_activos: 1,
      arriendos_reservados: 0,
      monto_total: 897750,
      ticket_promedio: 299250,
      ultima_renta: ISODate("2026-11-20T00:00:00Z"),
      categoria: "REGULAR",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12866487,
    documento: {
      tipo: "RUN",
      numero: 12866487,
      dv: "6",
      formateado: "12.866.487-6"
    },
    nombre: {
      pnombre: "LORENA",
      snombre: "ANDREA",
      appaterno: "STOLLER",
      apmaterno: "VARGAS",
      completo: "LORENA ANDREA STOLLER VARGAS"
    },
    direccion: {
      calle: "PASCUAL BABURIZZA 655",
      comuna_id: 94,
      comuna: "Estación Central"
    },
    contacto: {
      celular: 77764463,
      fono_fijo: 22773144
    },
    perfil: {
      renta: 250000,
      fecha_nacimiento: ISODate("1978-08-18T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "SOLTERO"
    },
    estadisticas: {
      arriendos_total: 3,
      arriendos_finalizados: 2,
      arriendos_activos: 1,
      arriendos_reservados: 0,
      monto_total: 385700,
      ticket_promedio: 128567,
      ultima_renta: ISODate("2026-11-10T00:00:00Z"),
      categoria: "REGULAR",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 13463138,
    documento: {
      tipo: "RUN",
      numero: 13463138,
      dv: "7",
      formateado: "13.463.138-7"
    },
    nombre: {
      pnombre: "PABLO",
      snombre: null,
      appaterno: "BRAVO",
      apmaterno: "HENRIQUEZ",
      completo: "PABLO BRAVO HENRIQUEZ"
    },
    direccion: {
      calle: "FLACO MARIN #107 V/ C. NORTE",
      comuna_id: 95,
      comuna: "San Bernardo"
    },
    contacto: {
      celular: 67783253,
      fono_fijo: 27766349
    },
    perfil: {
      renta: 380000,
      fecha_nacimiento: ISODate("1982-08-15T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "CASADO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 11657132,
    documento: {
      tipo: "RUN",
      numero: 11657132,
      dv: "8",
      formateado: "11.657.132-8"
    },
    nombre: {
      pnombre: "RONNY",
      snombre: "ABEL",
      appaterno: "ACUÑA",
      apmaterno: "BARRERA",
      completo: "RONNY ABEL ACUÑA BARRERA"
    },
    direccion: {
      calle: "OBS.ASTRONOMICO UC PAR.METROP.",
      comuna_id: 97,
      comuna: "La Cisterna"
    },
    contacto: {
      celular: 65296851,
      fono_fijo: 27370770
    },
    perfil: {
      renta: 420000,
      fecha_nacimiento: ISODate("1969-03-06T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "VIUDO"
    },
    estadisticas: {
      arriendos_total: 7,
      arriendos_finalizados: 7,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 1854700,
      ticket_promedio: 264957,
      ultima_renta: ISODate("2026-11-01T00:00:00Z"),
      categoria: "VIP / FRECUENTE",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12487147,
    documento: {
      tipo: "RUN",
      numero: 12487147,
      dv: "9",
      formateado: "12.487.147-9"
    },
    nombre: {
      pnombre: "JUAN",
      snombre: "ANDRES",
      appaterno: "MARIN",
      apmaterno: "ARAVENA",
      completo: "JUAN ANDRES MARIN ARAVENA"
    },
    direccion: {
      calle: "LAS PALMAS 134 V/CALIFORNIA",
      comuna_id: 98,
      comuna: "Quilicura"
    },
    contacto: {
      celular: 55417672,
      fono_fijo: 27780321
    },
    perfil: {
      renta: 560000,
      fecha_nacimiento: ISODate("1968-08-20T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "SOLTERO"
    },
    estadisticas: {
      arriendos_total: 4,
      arriendos_finalizados: 4,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 756200,
      ticket_promedio: 189050,
      ultima_renta: ISODate("2026-05-18T00:00:00Z"),
      categoria: "REGULAR",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12817700,
    documento: {
      tipo: "RUN",
      numero: 12817700,
      dv: "K",
      formateado: "12.817.700-K"
    },
    nombre: {
      pnombre: "CLAUDIA",
      snombre: null,
      appaterno: "VARGAS",
      apmaterno: "GARAY",
      completo: "CLAUDIA VARGAS GARAY"
    },
    direccion: {
      calle: "PJE.BELEN Nº8 P/GERALDINE",
      comuna_id: 99,
      comuna: "Quinta Normal"
    },
    contacto: {
      celular: 68111801,
      fono_fijo: null
    },
    perfil: {
      renta: 400000,
      fecha_nacimiento: ISODate("1968-08-28T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "CASADO"
    },
    estadisticas: {
      arriendos_total: 2,
      arriendos_finalizados: 2,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 501600,
      ticket_promedio: 250800,
      ultima_renta: ISODate("2026-05-11T00:00:00Z"),
      categoria: "REGULAR",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 9499044,
    documento: {
      tipo: "RUN",
      numero: 9499044,
      dv: "5",
      formateado: "9.499.044-5"
    },
    nombre: {
      pnombre: "CLAUDIO",
      snombre: "ROBERTO",
      appaterno: "ROJAS",
      apmaterno: "ACHA",
      completo: "CLAUDIO ROBERTO ROJAS ACHA"
    },
    direccion: {
      calle: "DR LUIS BISQUERT 2924 DPTO. 4",
      comuna_id: 106,
      comuna: "La Granja"
    },
    contacto: {
      celular: 78172323,
      fono_fijo: 22380333
    },
    perfil: {
      renta: 300000,
      fecha_nacimiento: ISODate("1967-10-17T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "VIUDO"
    },
    estadisticas: {
      arriendos_total: 2,
      arriendos_finalizados: 2,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 43700,
      ticket_promedio: 21850,
      ultima_renta: ISODate("2026-06-17T00:00:00Z"),
      categoria: "REGULAR",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 11996940,
    documento: {
      tipo: "RUN",
      numero: 11996940,
      dv: "6",
      formateado: "11.996.940-6"
    },
    nombre: {
      pnombre: "JUAN",
      snombre: "ANTONIO",
      appaterno: "ORELLANA",
      apmaterno: "SAAVEDRA",
      completo: "JUAN ANTONIO ORELLANA SAAVEDRA"
    },
    direccion: {
      calle: "SANTA MARTA 9415 P/STA. TERESA",
      comuna_id: 107,
      comuna: "La Pintana"
    },
    contacto: {
      celular: 88111254,
      fono_fijo: 56434256
    },
    perfil: {
      renta: 200000,
      fecha_nacimiento: ISODate("1969-08-14T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "SOLTERO"
    },
    estadisticas: {
      arriendos_total: 2,
      arriendos_finalizados: 2,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 91200,
      ticket_promedio: 45600,
      ultima_renta: ISODate("2026-06-07T00:00:00Z"),
      categoria: "REGULAR",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 14558221,
    documento: {
      tipo: "RUN",
      numero: 14558221,
      dv: "7",
      formateado: "14.558.221-7"
    },
    nombre: {
      pnombre: "ALAN",
      snombre: "MAURICIO",
      appaterno: "PASTEN",
      apmaterno: "JORQUERA",
      completo: "ALAN MAURICIO PASTEN JORQUERA"
    },
    direccion: {
      calle: "BALMACEDA Nº15",
      comuna_id: 108,
      comuna: "Lo Espejo"
    },
    contacto: {
      celular: 96469095,
      fono_fijo: 28421196
    },
    perfil: {
      renta: 180000,
      fecha_nacimiento: ISODate("1967-08-16T00:00:00Z"),
      tipo_cliente: {
        codigo: "C",
        nombre: "Nacional"
      },
      estado_civil: "CASADO"
    },
    estadisticas: {
      arriendos_total: 2,
      arriendos_finalizados: 2,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 199500,
      ticket_promedio: 99750,
      ultima_renta: ISODate("2026-06-13T00:00:00Z"),
      categoria: "REGULAR",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12459100,
    documento: {
      tipo: "RUN",
      numero: 12459100,
      dv: "8",
      formateado: "12.459.100-8"
    },
    nombre: {
      pnombre: "SERGIO",
      snombre: null,
      appaterno: "POBLETE",
      apmaterno: "FUENTES",
      completo: "SERGIO POBLETE FUENTES"
    },
    direccion: {
      calle: "TINGUIRIRICA 3553 V/FORESTA",
      comuna_id: 80,
      comuna: "Las Condes"
    },
    contacto: {
      celular: null,
      fono_fijo: 27464857
    },
    perfil: {
      renta: 340000,
      fecha_nacimiento: ISODate("1969-09-21T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "DIVORCIADO"
    },
    estadisticas: {
      arriendos_total: 2,
      arriendos_finalizados: 2,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 266000,
      ticket_promedio: 133000,
      ultima_renta: ISODate("2026-06-03T00:00:00Z"),
      categoria: "REGULAR",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 8716085,
    documento: {
      tipo: "RUN",
      numero: 8716085,
      dv: "9",
      formateado: "8.716.085-9"
    },
    nombre: {
      pnombre: "VICTOR",
      snombre: "HUGO",
      appaterno: "HORMAZABAL",
      apmaterno: "SAGREDO",
      completo: "VICTOR HUGO HORMAZABAL SAGREDO"
    },
    direccion: {
      calle: "DORSAL 5912 V/MANUEL RODRIGUEZ",
      comuna_id: 81,
      comuna: "Providencia"
    },
    contacto: {
      celular: null,
      fono_fijo: 27789260
    },
    perfil: {
      renta: 260000,
      fecha_nacimiento: ISODate("1973-08-29T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "SOLTERO"
    },
    estadisticas: {
      arriendos_total: 2,
      arriendos_finalizados: 2,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 228000,
      ticket_promedio: 114000,
      ultima_renta: ISODate("2026-06-08T00:00:00Z"),
      categoria: "REGULAR",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12503185,
    documento: {
      tipo: "RUN",
      numero: 12503185,
      dv: "0",
      formateado: "12.503.185-0"
    },
    nombre: {
      pnombre: "JEAN",
      snombre: "PAUL",
      appaterno: "SILVA",
      apmaterno: "GONZALEZ",
      completo: "JEAN PAUL SILVA GONZALEZ"
    },
    direccion: {
      calle: "CALLE HOLANDA 073 V/PORVENIR",
      comuna_id: 82,
      comuna: "Santiago"
    },
    contacto: {
      celular: 85289043,
      fono_fijo: 28509240
    },
    perfil: {
      renta: 300000,
      fecha_nacimiento: ISODate("1968-08-27T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "CASADO"
    },
    estadisticas: {
      arriendos_total: 4,
      arriendos_finalizados: 4,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 471200,
      ticket_promedio: 117800,
      ultima_renta: ISODate("2026-07-03T00:00:00Z"),
      categoria: "REGULAR",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 10586995,
    documento: {
      tipo: "RUN",
      numero: 10586995,
      dv: "1",
      formateado: "10.586.995-1"
    },
    nombre: {
      pnombre: "JOSE",
      snombre: "LUIS",
      appaterno: "MUÑOZ",
      apmaterno: "FERNANDEZ",
      completo: "JOSE LUIS MUÑOZ FERNANDEZ"
    },
    direccion: {
      calle: "AV.LAS TORRES 152",
      comuna_id: 83,
      comuna: "Ñuñoa"
    },
    contacto: {
      celular: 98725363,
      fono_fijo: null
    },
    perfil: {
      renta: 1200000,
      fecha_nacimiento: ISODate("1968-03-06T00:00:00Z"),
      tipo_cliente: {
        codigo: "D",
        nombre: "Extranjero"
      },
      estado_civil: "DIVORCIADO"
    },
    estadisticas: {
      arriendos_total: 2,
      arriendos_finalizados: 2,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 364800,
      ticket_promedio: 182400,
      ultima_renta: ISODate("2026-07-03T00:00:00Z"),
      categoria: "REGULAR",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 11949670,
    documento: {
      tipo: "RUN",
      numero: 11949670,
      dv: "2",
      formateado: "11.949.670-2"
    },
    nombre: {
      pnombre: "CLAUDIO",
      snombre: null,
      appaterno: "CONTRERAS",
      apmaterno: "MIRANDA",
      completo: "CLAUDIO CONTRERAS MIRANDA"
    },
    direccion: {
      calle: "VISTA HERMOSA 2126 P/H.ALTO",
      comuna_id: 84,
      comuna: "Vitacura"
    },
    contacto: {
      celular: 68546237,
      fono_fijo: 28310255
    },
    perfil: {
      renta: 500000,
      fecha_nacimiento: ISODate("1989-08-15T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "VIUDO"
    },
    estadisticas: {
      arriendos_total: 2,
      arriendos_finalizados: 2,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 547200,
      ticket_promedio: 273600,
      ultima_renta: ISODate("2026-07-01T00:00:00Z"),
      categoria: "REGULAR",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 9771046,
    documento: {
      tipo: "RUN",
      numero: 9771046,
      dv: "3",
      formateado: "9.771.046-3"
    },
    nombre: {
      pnombre: "LUIS",
      snombre: "ALFREDO",
      appaterno: "ZAMORANO",
      apmaterno: "ELIZONDO",
      completo: "LUIS ALFREDO ZAMORANO ELIZONDO"
    },
    direccion: {
      calle: "ALAMEDA 301",
      comuna_id: 85,
      comuna: "La Reina"
    },
    contacto: {
      celular: 72940059,
      fono_fijo: 26332876
    },
    perfil: {
      renta: 320000,
      fecha_nacimiento: ISODate("1967-10-23T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "SOLTERO"
    },
    estadisticas: {
      arriendos_total: 2,
      arriendos_finalizados: 2,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 665000,
      ticket_promedio: 332500,
      ultima_renta: ISODate("2026-08-03T00:00:00Z"),
      categoria: "REGULAR",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12095272,
    documento: {
      tipo: "RUN",
      numero: 12095272,
      dv: "4",
      formateado: "12.095.272-4"
    },
    nombre: {
      pnombre: "DAMASO",
      snombre: null,
      appaterno: "ROJAS",
      apmaterno: "RODRIGUEZ",
      completo: "DAMASO ROJAS RODRIGUEZ"
    },
    direccion: {
      calle: "URMENETA 1124 D.302",
      comuna_id: 86,
      comuna: "La Florida"
    },
    contacto: {
      celular: 66213729,
      fono_fijo: 26210614
    },
    perfil: {
      renta: 160000,
      fecha_nacimiento: ISODate("1969-08-15T00:00:00Z"),
      tipo_cliente: {
        codigo: "C",
        nombre: "Nacional"
      },
      estado_civil: "CASADO"
    },
    estadisticas: {
      arriendos_total: 2,
      arriendos_finalizados: 2,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 332500,
      ticket_promedio: 166250,
      ultima_renta: ISODate("2026-08-03T00:00:00Z"),
      categoria: "REGULAR",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 14632410,
    documento: {
      tipo: "RUN",
      numero: 14632410,
      dv: "5",
      formateado: "14.632.410-5"
    },
    nombre: {
      pnombre: "MONICA",
      snombre: "DEL CARMEN",
      appaterno: "VILLANUEVA",
      apmaterno: "YEPES",
      completo: "MONICA DEL CARMEN VILLANUEVA YEPES"
    },
    direccion: {
      calle: "GASPAR DE LA BARRERA 2815",
      comuna_id: 87,
      comuna: "Maipú"
    },
    contacto: {
      celular: 95586941,
      fono_fijo: 26830779
    },
    perfil: {
      renta: 240000,
      fecha_nacimiento: ISODate("1971-10-18T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "DIVORCIADO"
    },
    estadisticas: {
      arriendos_total: 2,
      arriendos_finalizados: 2,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 192850,
      ticket_promedio: 96425,
      ultima_renta: ISODate("2026-08-13T00:00:00Z"),
      categoria: "REGULAR",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 15353262,
    documento: {
      tipo: "RUN",
      numero: 15353262,
      dv: "K",
      formateado: "15.353.262-K"
    },
    nombre: {
      pnombre: "LUIS",
      snombre: null,
      appaterno: "BARRIOS",
      apmaterno: "HIDALGO",
      completo: "LUIS BARRIOS HIDALGO"
    },
    direccion: {
      calle: "BALMACEDA 966",
      comuna_id: 88,
      comuna: "Lo Barnechea"
    },
    contacto: {
      celular: 95596474,
      fono_fijo: 28213310
    },
    perfil: {
      renta: 260000,
      fecha_nacimiento: ISODate("1974-09-05T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "VIUDO"
    },
    estadisticas: {
      arriendos_total: 1,
      arriendos_finalizados: 1,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 192000,
      ticket_promedio: 192000,
      ultima_renta: ISODate("2025-09-03T00:00:00Z"),
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 4604866,
    documento: {
      tipo: "RUN",
      numero: 4604866,
      dv: "0",
      formateado: "4.604.866-0"
    },
    nombre: {
      pnombre: "LUIS",
      snombre: "ALFONSO",
      appaterno: "AGUIRRE",
      apmaterno: "MUñOZ",
      completo: "LUIS ALFONSO AGUIRRE MUñOZ"
    },
    direccion: {
      calle: "VICHUQUEN 1462",
      comuna_id: 89,
      comuna: "Macul"
    },
    contacto: {
      celular: 88582729,
      fono_fijo: 26238494
    },
    perfil: {
      renta: 300000,
      fecha_nacimiento: ISODate("1945-07-06T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "SOLTERO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 14148957,
    documento: {
      tipo: "RUN",
      numero: 14148957,
      dv: "1",
      formateado: "14.148.957-1"
    },
    nombre: {
      pnombre: "JUAN",
      snombre: "ENRIQUE",
      appaterno: "MARTIN",
      apmaterno: "DONOSO",
      completo: "JUAN ENRIQUE MARTIN DONOSO"
    },
    direccion: {
      calle: "PJE. LOS FLORENTINOS 1804",
      comuna_id: 92,
      comuna: "Puente Alto"
    },
    contacto: {
      celular: 72850346,
      fono_fijo: 25428017
    },
    perfil: {
      renta: 400000,
      fecha_nacimiento: ISODate("1984-08-25T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "CASADO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12831482,
    documento: {
      tipo: "RUN",
      numero: 12831482,
      dv: "2",
      formateado: "12.831.482-2"
    },
    nombre: {
      pnombre: "PATRICIO",
      snombre: "ALONSO",
      appaterno: "ORELLANA",
      apmaterno: "GARRIDO",
      completo: "PATRICIO ALONSO ORELLANA GARRIDO"
    },
    direccion: {
      calle: "LOS GUAITECAS 1751",
      comuna_id: 94,
      comuna: "Estación Central"
    },
    contacto: {
      celular: 66228120,
      fono_fijo: 28572849
    },
    perfil: {
      renta: 200000,
      fecha_nacimiento: ISODate("1968-07-11T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "VIUDO"
    },
    estadisticas: {
      arriendos_total: 1,
      arriendos_finalizados: 1,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 299000,
      ticket_promedio: 299000,
      ultima_renta: ISODate("2025-09-03T00:00:00Z"),
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12186256,
    documento: {
      tipo: "RUN",
      numero: 12186256,
      dv: "3",
      formateado: "12.186.256-3"
    },
    nombre: {
      pnombre: "MANUEL",
      snombre: null,
      appaterno: "FUENTES",
      apmaterno: "MORENO",
      completo: "MANUEL FUENTES MORENO"
    },
    direccion: {
      calle: "HANOI 7474",
      comuna_id: 95,
      comuna: "San Bernardo"
    },
    contacto: {
      celular: null,
      fono_fijo: 26493855
    },
    perfil: {
      renta: 200000,
      fecha_nacimiento: ISODate("1969-06-13T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "SOLTERO"
    },
    estadisticas: {
      arriendos_total: 1,
      arriendos_finalizados: 1,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 385000,
      ticket_promedio: 385000,
      ultima_renta: ISODate("2025-09-03T00:00:00Z"),
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 11976208,
    documento: {
      tipo: "RUN",
      numero: 11976208,
      dv: "4",
      formateado: "11.976.208-4"
    },
    nombre: {
      pnombre: "MARIA",
      snombre: "DE LOS ANGELES",
      appaterno: "OPAZO",
      apmaterno: "AGUILERA",
      completo: "MARIA DE LOS ANGELES OPAZO AGUILERA"
    },
    direccion: {
      calle: "LOS TILOS 8924 P/LUIS BELTRAN",
      comuna_id: 97,
      comuna: "La Cisterna"
    },
    contacto: {
      celular: null,
      fono_fijo: 26442611
    },
    perfil: {
      renta: 600000,
      fecha_nacimiento: ISODate("1968-07-16T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "CASADO"
    },
    estadisticas: {
      arriendos_total: 1,
      arriendos_finalizados: 1,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 35000,
      ticket_promedio: 35000,
      ultima_renta: ISODate("2025-09-03T00:00:00Z"),
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12998853,
    documento: {
      tipo: "RUN",
      numero: 12998853,
      dv: "5",
      formateado: "12.998.853-5"
    },
    nombre: {
      pnombre: "CRISTIAN",
      snombre: null,
      appaterno: "TRINKE",
      apmaterno: "TRINKE",
      completo: "CRISTIAN TRINKE TRINKE"
    },
    direccion: {
      calle: "MANCO CAPAC 1756",
      comuna_id: 98,
      comuna: "Quilicura"
    },
    contacto: {
      celular: 97417379,
      fono_fijo: 27461014
    },
    perfil: {
      renta: 500000,
      fecha_nacimiento: ISODate("1967-08-04T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "DIVORCIADO"
    },
    estadisticas: {
      arriendos_total: 2,
      arriendos_finalizados: 2,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 319675,
      ticket_promedio: 159838,
      ultima_renta: ISODate("2025-09-13T00:00:00Z"),
      categoria: "REGULAR",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12947165,
    documento: {
      tipo: "RUN",
      numero: 12947165,
      dv: "6",
      formateado: "12.947.165-6"
    },
    nombre: {
      pnombre: "ROSA",
      snombre: "AMELIA",
      appaterno: "HISI",
      apmaterno: "DIAZ",
      completo: "ROSA AMELIA HISI DIAZ"
    },
    direccion: {
      calle: "ICARO 3580 V/SANTA INES",
      comuna_id: 99,
      comuna: "Quinta Normal"
    },
    contacto: {
      celular: 72950789,
      fono_fijo: 27360251
    },
    perfil: {
      renta: 250000,
      fecha_nacimiento: ISODate("1969-08-05T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "VIUDO"
    },
    estadisticas: {
      arriendos_total: 1,
      arriendos_finalizados: 1,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 115000,
      ticket_promedio: 115000,
      ultima_renta: ISODate("2025-09-03T00:00:00Z"),
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 13043565,
    documento: {
      tipo: "RUN",
      numero: 13043565,
      dv: "7",
      formateado: "13.043.565-7"
    },
    nombre: {
      pnombre: "WILLIBALDO",
      snombre: "ANTONIO",
      appaterno: "AGUILERA",
      apmaterno: "ROMAN",
      completo: "WILLIBALDO ANTONIO AGUILERA ROMAN"
    },
    direccion: {
      calle: "ANDES 4717",
      comuna_id: 106,
      comuna: "La Granja"
    },
    contacto: {
      celular: 62895758,
      fono_fijo: 27748105
    },
    perfil: {
      renta: 380000,
      fecha_nacimiento: ISODate("1969-08-16T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "SOLTERO"
    },
    estadisticas: {
      arriendos_total: 1,
      arriendos_finalizados: 1,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 105000,
      ticket_promedio: 105000,
      ultima_renta: ISODate("2025-09-03T00:00:00Z"),
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 13072743,
    documento: {
      tipo: "RUN",
      numero: 13072743,
      dv: "8",
      formateado: "13.072.743-8"
    },
    nombre: {
      pnombre: "JAIME",
      snombre: "MAURICIO",
      appaterno: "ORELLANA",
      apmaterno: "SERQUEIRA",
      completo: "JAIME MAURICIO ORELLANA SERQUEIRA"
    },
    direccion: {
      calle: "AV. 5 DE ABRIL 5693 A DPTO. 42",
      comuna_id: 107,
      comuna: "La Pintana"
    },
    contacto: {
      celular: 58214142,
      fono_fijo: null
    },
    perfil: {
      renta: 420000,
      fecha_nacimiento: ISODate("1986-08-19T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "CASADO"
    },
    estadisticas: {
      arriendos_total: 1,
      arriendos_finalizados: 1,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 105000,
      ticket_promedio: 105000,
      ultima_renta: ISODate("2025-09-11T00:00:00Z"),
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 16960649,
    documento: {
      tipo: "RUN",
      numero: 16960649,
      dv: "9",
      formateado: "16.960.649-9"
    },
    nombre: {
      pnombre: "ROCIO",
      snombre: null,
      appaterno: "RIQUELME",
      apmaterno: "CHAVEZ",
      completo: "ROCIO RIQUELME CHAVEZ"
    },
    direccion: {
      calle: "BALMACEDA 1070",
      comuna_id: 108,
      comuna: "Lo Espejo"
    },
    contacto: {
      celular: 57813075,
      fono_fijo: 28598452
    },
    perfil: {
      renta: 560000,
      fecha_nacimiento: ISODate("1979-08-06T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "DIVORCIADO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12468646,
    documento: {
      tipo: "RUN",
      numero: 12468646,
      dv: "K",
      formateado: "12.468.646-K"
    },
    nombre: {
      pnombre: "MANUEL",
      snombre: "EDUARDO",
      appaterno: "ALVAREZ",
      apmaterno: "MUÑOZ",
      completo: "MANUEL EDUARDO ALVAREZ MUÑOZ"
    },
    direccion: {
      calle: "EDUARDO MATTE 2180",
      comuna_id: 80,
      comuna: "Las Condes"
    },
    contacto: {
      celular: 67813075,
      fono_fijo: 25557973
    },
    perfil: {
      renta: 400000,
      fecha_nacimiento: ISODate("1969-08-07T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "CASADO"
    },
    estadisticas: {
      arriendos_total: 1,
      arriendos_finalizados: 1,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 105000,
      ticket_promedio: 105000,
      ultima_renta: ISODate("2025-09-03T00:00:00Z"),
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12656375,
    documento: {
      tipo: "RUN",
      numero: 12656375,
      dv: "5",
      formateado: "12.656.375-5"
    },
    nombre: {
      pnombre: "DAVID",
      snombre: "JESUS",
      appaterno: "SALDIAS",
      apmaterno: "ROJAS",
      completo: "DAVID JESUS SALDIAS ROJAS"
    },
    direccion: {
      calle: "LOS TURISTAS 0735 P/EL SALTO",
      comuna_id: 81,
      comuna: "Providencia"
    },
    contacto: {
      celular: 67813075,
      fono_fijo: 26224280
    },
    perfil: {
      renta: 300000,
      fecha_nacimiento: ISODate("1970-08-08T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "DIVORCIADO"
    },
    estadisticas: {
      arriendos_total: 1,
      arriendos_finalizados: 1,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 144000,
      ticket_promedio: 144000,
      ultima_renta: ISODate("2025-09-03T00:00:00Z"),
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 11635470,
    documento: {
      tipo: "RUN",
      numero: 11635470,
      dv: "6",
      formateado: "11.635.470-6"
    },
    nombre: {
      pnombre: "JOEL",
      snombre: null,
      appaterno: "RAMIREZ",
      apmaterno: "GUTIERREZ",
      completo: "JOEL RAMIREZ GUTIERREZ"
    },
    direccion: {
      calle: "SIERRA BELLA 1687",
      comuna_id: 82,
      comuna: "Santiago"
    },
    contacto: {
      celular: 65428513,
      fono_fijo: 25225838
    },
    perfil: {
      renta: 200000,
      fecha_nacimiento: ISODate("1968-08-09T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "VIUDO"
    },
    estadisticas: {
      arriendos_total: 1,
      arriendos_finalizados: 1,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 115000,
      ticket_promedio: 115000,
      ultima_renta: ISODate("2025-09-03T00:00:00Z"),
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 14415848,
    documento: {
      tipo: "RUN",
      numero: 14415848,
      dv: "7",
      formateado: "14.415.848-7"
    },
    nombre: {
      pnombre: "MIGUEL",
      snombre: "ROBERTO",
      appaterno: "MACHUCA",
      apmaterno: "ADONIS",
      completo: "MIGUEL ROBERTO MACHUCA ADONIS"
    },
    direccion: {
      calle: "LOS JAZMINES 1537 DPTO. 41 V.O",
      comuna_id: 83,
      comuna: "Ñuñoa"
    },
    contacto: {
      celular: 77446858,
      fono_fijo: 22383938
    },
    perfil: {
      renta: 180000,
      fecha_nacimiento: ISODate("1975-08-10T00:00:00Z"),
      tipo_cliente: {
        codigo: "C",
        nombre: "Nacional"
      },
      estado_civil: "SOLTERO"
    },
    estadisticas: {
      arriendos_total: 1,
      arriendos_finalizados: 1,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 210000,
      ticket_promedio: 210000,
      ultima_renta: ISODate("2025-03-03T00:00:00Z"),
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12241168,
    documento: {
      tipo: "RUN",
      numero: 12241168,
      dv: "8",
      formateado: "12.241.168-8"
    },
    nombre: {
      pnombre: "RODRIGO",
      snombre: null,
      appaterno: "RAMIREZ",
      apmaterno: "GUTIERREZ",
      completo: "RODRIGO RAMIREZ GUTIERREZ"
    },
    direccion: {
      calle: "GUIDO RENNI 4225",
      comuna_id: 84,
      comuna: "Vitacura"
    },
    contacto: {
      celular: null,
      fono_fijo: 25225838
    },
    perfil: {
      renta: 340000,
      fecha_nacimiento: ISODate("1969-08-11T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "CASADO"
    },
    estadisticas: {
      arriendos_total: 1,
      arriendos_finalizados: 1,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 87000,
      ticket_promedio: 87000,
      ultima_renta: ISODate("2025-03-03T00:00:00Z"),
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 9798044,
    documento: {
      tipo: "RUN",
      numero: 9798044,
      dv: "9",
      formateado: "9.798.044-9"
    },
    nombre: {
      pnombre: "JUAN",
      snombre: "ANTONIO",
      appaterno: "MALTRAIN",
      apmaterno: "CORTES",
      completo: "JUAN ANTONIO MALTRAIN CORTES"
    },
    direccion: {
      calle: "ENZO PINZA 3330",
      comuna_id: 85,
      comuna: "La Reina"
    },
    contacto: {
      celular: 92796904,
      fono_fijo: 25554298
    },
    perfil: {
      renta: 260000,
      fecha_nacimiento: ISODate("1968-08-12T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "VIUDO"
    },
    estadisticas: {
      arriendos_total: 2,
      arriendos_finalizados: 2,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 440800,
      ticket_promedio: 220400,
      ultima_renta: ISODate("2026-08-03T00:00:00Z"),
      categoria: "REGULAR",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12832359,
    documento: {
      tipo: "RUN",
      numero: 12832359,
      dv: "0",
      formateado: "12.832.359-0"
    },
    nombre: {
      pnombre: "CARLOS",
      snombre: "ANTONIO",
      appaterno: "SALAS",
      apmaterno: "TORO",
      completo: "CARLOS ANTONIO SALAS TORO"
    },
    direccion: {
      calle: "PJE.LLEUQUE 0861 V/EL PERAL 3",
      comuna_id: 86,
      comuna: "La Florida"
    },
    contacto: {
      celular: 95281124,
      fono_fijo: 22959031
    },
    perfil: {
      renta: 300000,
      fecha_nacimiento: ISODate("1970-08-13T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "SOLTERO"
    },
    estadisticas: {
      arriendos_total: 2,
      arriendos_finalizados: 2,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 319200,
      ticket_promedio: 159600,
      ultima_renta: ISODate("2026-08-03T00:00:00Z"),
      categoria: "REGULAR",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12302426,
    documento: {
      tipo: "RUN",
      numero: 12302426,
      dv: "1",
      formateado: "12.302.426-1"
    },
    nombre: {
      pnombre: "ALEX",
      snombre: null,
      appaterno: "ALVARADO",
      apmaterno: "ARAUNA",
      completo: "ALEX ALVARADO ARAUNA"
    },
    direccion: {
      calle: "PJE.CHONCHI 6678 V/LOS TRONCOS",
      comuna_id: 87,
      comuna: "Maipú"
    },
    contacto: {
      celular: 85283675,
      fono_fijo: 25230195
    },
    perfil: {
      renta: 1200000,
      fecha_nacimiento: ISODate("1969-08-14T00:00:00Z"),
      tipo_cliente: {
        codigo: "D",
        nombre: "Extranjero"
      },
      estado_civil: "CASADO"
    },
    estadisticas: {
      arriendos_total: 2,
      arriendos_finalizados: 2,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 665000,
      ticket_promedio: 332500,
      ultima_renta: ISODate("2026-08-03T00:00:00Z"),
      categoria: "REGULAR",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12859931,
    documento: {
      tipo: "RUN",
      numero: 12859931,
      dv: "2",
      formateado: "12.859.931-2"
    },
    nombre: {
      pnombre: "CRISTIAN",
      snombre: "ALBERTO",
      appaterno: "CESPEDES",
      apmaterno: "LANDEROS",
      completo: "CRISTIAN ALBERTO CESPEDES LANDEROS"
    },
    direccion: {
      calle: "BAUTISTA IBARRAL 277",
      comuna_id: 88,
      comuna: "Lo Barnechea"
    },
    contacto: {
      celular: 82886471,
      fono_fijo: 27765868
    },
    perfil: {
      renta: 500000,
      fecha_nacimiento: ISODate("1968-08-15T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "DIVORCIADO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12467533,
    documento: {
      tipo: "RUN",
      numero: 12467533,
      dv: "3",
      formateado: "12.467.533-3"
    },
    nombre: {
      pnombre: "JUAN",
      snombre: "BAUTISTA",
      appaterno: "HERNANDEZ",
      apmaterno: "DIAZ",
      completo: "JUAN BAUTISTA HERNANDEZ DIAZ"
    },
    direccion: {
      calle: "VARGAS SALCEDO 1541",
      comuna_id: 89,
      comuna: "Macul"
    },
    contacto: {
      celular: 68153576,
      fono_fijo: 25332923
    },
    perfil: {
      renta: 320000,
      fecha_nacimiento: ISODate("1967-08-16T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "VIUDO"
    },
    estadisticas: {
      arriendos_total: 2,
      arriendos_finalizados: 2,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 1330000,
      ticket_promedio: 665000,
      ultima_renta: ISODate("2026-08-03T00:00:00Z"),
      categoria: "REGULAR",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12470801,
    documento: {
      tipo: "RUN",
      numero: 12470801,
      dv: "4",
      formateado: "12.470.801-4"
    },
    nombre: {
      pnombre: "JACQUELINE",
      snombre: "CAROLINA",
      appaterno: "SANCHEZ",
      apmaterno: "RIVERA",
      completo: "JACQUELINE CAROLINA SANCHEZ RIVERA"
    },
    direccion: {
      calle: "LUIS INFANTE CERDA 5315",
      comuna_id: 92,
      comuna: "Puente Alto"
    },
    contacto: {
      celular: 55212127,
      fono_fijo: 27412764
    },
    perfil: {
      renta: 160000,
      fecha_nacimiento: ISODate("1968-08-17T00:00:00Z"),
      tipo_cliente: {
        codigo: "C",
        nombre: "Nacional"
      },
      estado_civil: "SOLTERO"
    },
    estadisticas: {
      arriendos_total: 2,
      arriendos_finalizados: 2,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 551000,
      ticket_promedio: 275500,
      ultima_renta: ISODate("2026-07-03T00:00:00Z"),
      categoria: "REGULAR",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 13035746,
    documento: {
      tipo: "RUN",
      numero: 13035746,
      dv: "5",
      formateado: "13.035.746-5"
    },
    nombre: {
      pnombre: "DANIEL",
      snombre: "MAURICIO",
      appaterno: "LARA",
      apmaterno: "LECAROS",
      completo: "DANIEL MAURICIO LARA LECAROS"
    },
    direccion: {
      calle: "FRANCISCO ESCALONA 3790",
      comuna_id: 94,
      comuna: "Estación Central"
    },
    contacto: {
      celular: 55212127,
      fono_fijo: null
    },
    perfil: {
      renta: 240000,
      fecha_nacimiento: ISODate("1970-08-18T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "VIUDO"
    },
    estadisticas: {
      arriendos_total: 4,
      arriendos_finalizados: 4,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 450300,
      ticket_promedio: 112575,
      ultima_renta: ISODate("2026-07-03T00:00:00Z"),
      categoria: "REGULAR",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12866998,
    documento: {
      tipo: "RUN",
      numero: 12866998,
      dv: "K",
      formateado: "12.866.998-K"
    },
    nombre: {
      pnombre: "CRISTIAN",
      snombre: "ALEJANDRO",
      appaterno: "AVILA",
      apmaterno: "RETAMALES",
      completo: "CRISTIAN ALEJANDRO AVILA RETAMALES"
    },
    direccion: {
      calle: "TURMALINA 1495 V/LA SALUD",
      comuna_id: 95,
      comuna: "San Bernardo"
    },
    contacto: {
      celular: 62562637,
      fono_fijo: 25457317
    },
    perfil: {
      renta: 260000,
      fecha_nacimiento: ISODate("1969-08-19T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "SOLTERO"
    },
    estadisticas: {
      arriendos_total: 2,
      arriendos_finalizados: 2,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 133000,
      ticket_promedio: 66500,
      ultima_renta: ISODate("2026-07-03T00:00:00Z"),
      categoria: "REGULAR",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 11872936,
    documento: {
      tipo: "RUN",
      numero: 11872936,
      dv: "0",
      formateado: "11.872.936-0"
    },
    nombre: {
      pnombre: "LUIS",
      snombre: null,
      appaterno: "VIDAL",
      apmaterno: "OSSES",
      completo: "LUIS VIDAL OSSES"
    },
    direccion: {
      calle: "C.NUEVA IMPERIAL 1045 B/1 DEPTO. 25",
      comuna_id: 97,
      comuna: "La Cisterna"
    },
    contacto: {
      celular: 56813593,
      fono_fijo: 25293595
    },
    perfil: {
      renta: 300000,
      fecha_nacimiento: ISODate("1967-08-20T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "CASADO"
    },
    estadisticas: {
      arriendos_total: 2,
      arriendos_finalizados: 2,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 66500,
      ticket_promedio: 33250,
      ultima_renta: ISODate("2026-07-03T00:00:00Z"),
      categoria: "REGULAR",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 14526736,
    documento: {
      tipo: "RUN",
      numero: 14526736,
      dv: "1",
      formateado: "14.526.736-1"
    },
    nombre: {
      pnombre: "ROSA",
      snombre: "EMILIA",
      appaterno: "VALENZUELA",
      apmaterno: "MONTOYA",
      completo: "ROSA EMILIA VALENZUELA MONTOYA"
    },
    direccion: {
      calle: "GENARO PRIETO 910 P/EL TRANQUE",
      comuna_id: 98,
      comuna: "Quilicura"
    },
    contacto: {
      celular: 56812350,
      fono_fijo: 28503179
    },
    perfil: {
      renta: 400000,
      fecha_nacimiento: ISODate("1976-08-21T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "VIUDO"
    },
    estadisticas: {
      arriendos_total: 2,
      arriendos_finalizados: 2,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 305900,
      ticket_promedio: 152950,
      ultima_renta: ISODate("2026-07-03T00:00:00Z"),
      categoria: "REGULAR",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 9964101,
    documento: {
      tipo: "RUN",
      numero: 9964101,
      dv: "2",
      formateado: "9.964.101-2"
    },
    nombre: {
      pnombre: "CARLOS",
      snombre: "RAUL",
      appaterno: "MENESES",
      apmaterno: "RUBIO",
      completo: "CARLOS RAUL MENESES RUBIO"
    },
    direccion: {
      calle: "SANTA MARTA 0713",
      comuna_id: 99,
      comuna: "Quinta Normal"
    },
    contacto: {
      celular: 68500893,
      fono_fijo: 25293285
    },
    perfil: {
      renta: 200000,
      fecha_nacimiento: ISODate("1966-08-22T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "SOLTERO"
    },
    estadisticas: {
      arriendos_total: 2,
      arriendos_finalizados: 2,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 218500,
      ticket_promedio: 109250,
      ultima_renta: ISODate("2026-07-03T00:00:00Z"),
      categoria: "REGULAR",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12495120,
    documento: {
      tipo: "RUN",
      numero: 12495120,
      dv: "3",
      formateado: "12.495.120-3"
    },
    nombre: {
      pnombre: "CRISTIAN",
      snombre: "RAUL",
      appaterno: "RUIZ",
      apmaterno: "BRIONES",
      completo: "CRISTIAN RAUL RUIZ BRIONES"
    },
    direccion: {
      calle: "PJE. FREIRINA 3630",
      comuna_id: 106,
      comuna: "La Granja"
    },
    contacto: {
      celular: 57762111,
      fono_fijo: 23243232
    },
    perfil: {
      renta: 200000,
      fecha_nacimiento: ISODate("1969-08-23T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "CASADO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 13050707,
    documento: {
      tipo: "RUN",
      numero: 13050707,
      dv: "4",
      formateado: "13.050.707-4"
    },
    nombre: {
      pnombre: "FREDY",
      snombre: "GUILLERMO",
      appaterno: "VALLE",
      apmaterno: "CASTRIZELO",
      completo: "FREDY GUILLERMO VALLE CASTRIZELO"
    },
    direccion: {
      calle: "PALERMO P/LA RAZON 2023",
      comuna_id: 107,
      comuna: "La Pintana"
    },
    contacto: {
      celular: null,
      fono_fijo: 27378107
    },
    perfil: {
      renta: 600000,
      fecha_nacimiento: ISODate("1969-08-24T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "DIVORCIADO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12415220,
    documento: {
      tipo: "RUN",
      numero: 12415220,
      dv: "5",
      formateado: "12.415.220-5"
    },
    nombre: {
      pnombre: "ALEJANDRA",
      snombre: null,
      appaterno: "CASTRO",
      apmaterno: "TOBAR",
      completo: "ALEJANDRA CASTRO TOBAR"
    },
    direccion: {
      calle: "RODR. DE ARAYA 4651B B/11 DEPTO. 42",
      comuna_id: 108,
      comuna: "Lo Espejo"
    },
    contacto: {
      celular: null,
      fono_fijo: 22763621
    },
    perfil: {
      renta: 500000,
      fecha_nacimiento: ISODate("1969-08-25T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "VIUDO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12459400,
    documento: {
      tipo: "RUN",
      numero: 12459400,
      dv: "6",
      formateado: "12.459.400-6"
    },
    nombre: {
      pnombre: "RAFAEL",
      snombre: "MATIAS",
      appaterno: "PICHIHUINCA",
      apmaterno: "JORQUERA",
      completo: "RAFAEL MATIAS PICHIHUINCA JORQUERA"
    },
    direccion: {
      calle: "INGENIERO GIROZ 6035",
      comuna_id: 80,
      comuna: "Las Condes"
    },
    contacto: {
      celular: null,
      fono_fijo: 27783484
    },
    perfil: {
      renta: 250000,
      fecha_nacimiento: ISODate("1969-08-26T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "SOLTERO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12649413,
    documento: {
      tipo: "RUN",
      numero: 12649413,
      dv: "7",
      formateado: "12.649.413-7"
    },
    nombre: {
      pnombre: "JESSICA",
      snombre: "EUGENIA",
      appaterno: "MANZANO",
      apmaterno: "QUINTANILLA",
      completo: "JESSICA EUGENIA MANZANO QUINTANILLA"
    },
    direccion: {
      calle: "PJE. LAMPA 1391 V/LOS MINERALE",
      comuna_id: 81,
      comuna: "Providencia"
    },
    contacto: {
      celular: 92894026,
      fono_fijo: 26259699
    },
    perfil: {
      renta: 380000,
      fecha_nacimiento: ISODate("1967-08-27T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "CASADO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12610458,
    documento: {
      tipo: "RUN",
      numero: 12610458,
      dv: "8",
      formateado: "12.610.458-8"
    },
    nombre: {
      pnombre: "MACARENA",
      snombre: null,
      appaterno: "BARTLAU",
      apmaterno: "VARGAS",
      completo: "MACARENA BARTLAU VARGAS"
    },
    direccion: {
      calle: "MARIA VIAL 8028",
      comuna_id: 82,
      comuna: "Santiago"
    },
    contacto: {
      celular: 95412144,
      fono_fijo: 25273848
    },
    perfil: {
      renta: 420000,
      fecha_nacimiento: ISODate("1970-08-28T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "DIVORCIADO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12364085,
    documento: {
      tipo: "RUN",
      numero: 12364085,
      dv: "9",
      formateado: "12.364.085-9"
    },
    nombre: {
      pnombre: "FREDDY",
      snombre: "RODOLFO",
      appaterno: "ARAYA",
      apmaterno: "CAMUS",
      completo: "FREDDY RODOLFO ARAYA CAMUS"
    },
    direccion: {
      calle: "CARRERA 027",
      comuna_id: 83,
      comuna: "Ñuñoa"
    },
    contacto: {
      celular: 88721366,
      fono_fijo: 28461589
    },
    perfil: {
      renta: 560000,
      fecha_nacimiento: ISODate("1968-08-29T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "VIUDO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12460769,
    documento: {
      tipo: "RUN",
      numero: 12460769,
      dv: "K",
      formateado: "12.460.769-K"
    },
    nombre: {
      pnombre: "ERIC",
      snombre: "ANTONIO",
      appaterno: "DAZA",
      apmaterno: "GUERRERO",
      completo: "ERIC ANTONIO DAZA GUERRERO"
    },
    direccion: {
      calle: "HERRERA 618",
      comuna_id: 84,
      comuna: "Vitacura"
    },
    contacto: {
      celular: 86966329,
      fono_fijo: 26813742
    },
    perfil: {
      renta: 400000,
      fecha_nacimiento: ISODate("1969-08-30T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "SOLTERO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 13072796,
    documento: {
      tipo: "RUN",
      numero: 13072796,
      dv: "5",
      formateado: "13.072.796-5"
    },
    nombre: {
      pnombre: "WANDA",
      snombre: "ANDREA",
      appaterno: "MEDINA",
      apmaterno: "CAMUS",
      completo: "WANDA ANDREA MEDINA CAMUS"
    },
    direccion: {
      calle: "ICTINOS 1162 VILLA PEDRO LAGOS",
      comuna_id: 85,
      comuna: "La Reina"
    },
    contacto: {
      celular: 86229671,
      fono_fijo: 22797176
    },
    perfil: {
      renta: 300000,
      fecha_nacimiento: ISODate("1969-08-31T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "CASADO"
    },
    estadisticas: {
      arriendos_total: 6,
      arriendos_finalizados: 6,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 556750,
      ticket_promedio: 92792,
      ultima_renta: ISODate("2026-08-03T00:00:00Z"),
      categoria: "VIP / FRECUENTE",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12649650,
    documento: {
      tipo: "RUN",
      numero: 12649650,
      dv: "6",
      formateado: "12.649.650-6"
    },
    nombre: {
      pnombre: "DIEGO",
      snombre: "ALBERTO",
      appaterno: "CUADRA",
      apmaterno: "DISSI",
      completo: "DIEGO ALBERTO CUADRA DISSI"
    },
    direccion: {
      calle: "PJE.OLGA DONOSO 4047 P/E.GONEL",
      comuna_id: 86,
      comuna: "La Florida"
    },
    contacto: {
      celular: 57788381,
      fono_fijo: 26251788
    },
    perfil: {
      renta: 450000,
      fecha_nacimiento: ISODate("1993-01-08T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "DIVORCIADO"
    },
    estadisticas: {
      arriendos_total: 2,
      arriendos_finalizados: 2,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 43700,
      ticket_promedio: 21850,
      ultima_renta: ISODate("2026-08-03T00:00:00Z"),
      categoria: "REGULAR",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 13078214,
    documento: {
      tipo: "RUN",
      numero: 13078214,
      dv: "7",
      formateado: "13.078.214-7"
    },
    nombre: {
      pnombre: "KATHERINE",
      snombre: "ANDREA",
      appaterno: "CONCHA",
      apmaterno: "MONTECINOS",
      completo: "KATHERINE ANDREA CONCHA MONTECINOS"
    },
    direccion: {
      calle: "AV. GRECIA 5055 BL/2 DPTO. 22",
      comuna_id: 87,
      comuna: "Maipú"
    },
    contacto: {
      celular: 67415270,
      fono_fijo: 22724039
    },
    perfil: {
      renta: 180000,
      fecha_nacimiento: ISODate("1970-09-01T00:00:00Z"),
      tipo_cliente: {
        codigo: "C",
        nombre: "Nacional"
      },
      estado_civil: "VIUDO"
    },
    estadisticas: {
      arriendos_total: 2,
      arriendos_finalizados: 2,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 71250,
      ticket_promedio: 35625,
      ultima_renta: ISODate("2026-07-03T00:00:00Z"),
      categoria: "REGULAR",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12189232,
    documento: {
      tipo: "RUN",
      numero: 12189232,
      dv: "8",
      formateado: "12.189.232-8"
    },
    nombre: {
      pnombre: "XIMENA",
      snombre: "MARGARITA",
      appaterno: "DELGADO",
      apmaterno: "GALLEGOS",
      completo: "XIMENA MARGARITA DELGADO GALLEGOS"
    },
    direccion: {
      calle: "LUXEMBURGO Nº9609",
      comuna_id: 88,
      comuna: "Lo Barnechea"
    },
    contacto: {
      celular: 57719055,
      fono_fijo: 22202264
    },
    perfil: {
      renta: 340000,
      fecha_nacimiento: ISODate("1967-09-02T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "SOLTERO"
    },
    estadisticas: {
      arriendos_total: 2,
      arriendos_finalizados: 2,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 66500,
      ticket_promedio: 33250,
      ultima_renta: ISODate("2026-08-03T00:00:00Z"),
      categoria: "REGULAR",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 8533901,
    documento: {
      tipo: "RUN",
      numero: 8533901,
      dv: "9",
      formateado: "8.533.901-9"
    },
    nombre: {
      pnombre: "CRISTIAN",
      snombre: null,
      appaterno: "QUEZADA",
      apmaterno: "VILLENA",
      completo: "CRISTIAN QUEZADA VILLENA"
    },
    direccion: {
      calle: "P. LOS INCAS 1734 V/OLIMPO II",
      comuna_id: 89,
      comuna: "Macul"
    },
    contacto: {
      celular: 76814737,
      fono_fijo: 25321876
    },
    perfil: {
      renta: 260000,
      fecha_nacimiento: ISODate("1972-09-03T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "CASADO"
    },
    estadisticas: {
      arriendos_total: 2,
      arriendos_finalizados: 2,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 27550,
      ticket_promedio: 13775,
      ultima_renta: ISODate("2026-03-03T00:00:00Z"),
      categoria: "REGULAR",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12871924,
    documento: {
      tipo: "RUN",
      numero: 12871924,
      dv: "0",
      formateado: "12.871.924-0"
    },
    nombre: {
      pnombre: "JESSICA",
      snombre: "RAFAELA",
      appaterno: "VENEGAS",
      apmaterno: "TORRES",
      completo: "JESSICA RAFAELA VENEGAS TORRES"
    },
    direccion: {
      calle: "GARCIA REYES Nº55C",
      comuna_id: 92,
      comuna: "Puente Alto"
    },
    contacto: {
      celular: 77735367,
      fono_fijo: 26817651
    },
    perfil: {
      renta: 300000,
      fecha_nacimiento: ISODate("1970-09-04T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "VIUDO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 13072368,
    documento: {
      tipo: "RUN",
      numero: 13072368,
      dv: "1",
      formateado: "13.072.368-1"
    },
    nombre: {
      pnombre: "ALEX",
      snombre: "RAUL",
      appaterno: "JORQUERA",
      apmaterno: "VERA",
      completo: "ALEX RAUL JORQUERA VERA"
    },
    direccion: {
      calle: "SENDA 12 B/1157 DEPTO. A V/C.18 NOR",
      comuna_id: 94,
      comuna: "Estación Central"
    },
    contacto: {
      celular: 67356222,
      fono_fijo: 22424598
    },
    perfil: {
      renta: 1200000,
      fecha_nacimiento: ISODate("1960-08-25T00:00:00Z"),
      tipo_cliente: {
        codigo: "D",
        nombre: "Extranjero"
      },
      estado_civil: "SOLTERO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 11226732,
    documento: {
      tipo: "RUN",
      numero: 11226732,
      dv: "2",
      formateado: "11.226.732-2"
    },
    nombre: {
      pnombre: "JUAN",
      snombre: "MAURICIO",
      appaterno: "CAVANELA",
      apmaterno: "ORTEGA",
      completo: "JUAN MAURICIO CAVANELA ORTEGA"
    },
    direccion: {
      calle: "PJE BATUCO #9457 V/OHIGGINS",
      comuna_id: 95,
      comuna: "San Bernardo"
    },
    contacto: {
      celular: 52710253,
      fono_fijo: 22816328
    },
    perfil: {
      renta: 500000,
      fecha_nacimiento: ISODate("1968-09-05T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "CASADO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 11695597,
    documento: {
      tipo: "RUN",
      numero: 11695597,
      dv: "3",
      formateado: "11.695.597-3"
    },
    nombre: {
      pnombre: "JUAN",
      snombre: "EMILIO",
      appaterno: "BASOALTO",
      apmaterno: "ARANGUIZ",
      completo: "JUAN EMILIO BASOALTO ARANGUIZ"
    },
    direccion: {
      calle: "SANTA FILOMENA DE NOS",
      comuna_id: 97,
      comuna: "La Cisterna"
    },
    contacto: {
      celular: 55212406,
      fono_fijo: 28575175
    },
    perfil: {
      renta: 320000,
      fecha_nacimiento: ISODate("1966-09-06T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "DIVORCIADO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 13082881,
    documento: {
      tipo: "RUN",
      numero: 13082881,
      dv: "4",
      formateado: "13.082.881-4"
    },
    nombre: {
      pnombre: "FELIPE",
      snombre: "SANTIAGO",
      appaterno: "FUENTES",
      apmaterno: "FAUNDEZ",
      completo: "FELIPE SANTIAGO FUENTES FAUNDEZ"
    },
    direccion: {
      calle: "GUAYACAN # 063 V/FABERIO",
      comuna_id: 98,
      comuna: "Quilicura"
    },
    contacto: {
      celular: 77413705,
      fono_fijo: 28510780
    },
    perfil: {
      renta: 160000,
      fecha_nacimiento: ISODate("1970-09-07T00:00:00Z"),
      tipo_cliente: {
        codigo: "C",
        nombre: "Nacional"
      },
      estado_civil: "VIUDO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 14319321,
    documento: {
      tipo: "RUN",
      numero: 14319321,
      dv: "5",
      formateado: "14.319.321-5"
    },
    nombre: {
      pnombre: "PATRICIA",
      snombre: "XIMENA",
      appaterno: "SALVO",
      apmaterno: "GUTIERREZ",
      completo: "PATRICIA XIMENA SALVO GUTIERREZ"
    },
    direccion: {
      calle: "PJE # 1 Nº675 P/ANTUPILLAN",
      comuna_id: 99,
      comuna: "Quinta Normal"
    },
    contacto: {
      celular: 92853737,
      fono_fijo: 28587242
    },
    perfil: {
      renta: 240000,
      fecha_nacimiento: ISODate("1945-08-01T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "SOLTERO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 10268208,
    documento: {
      tipo: "RUN",
      numero: 10268208,
      dv: "K",
      formateado: "10.268.208-K"
    },
    nombre: {
      pnombre: "LUIS",
      snombre: "ALBERTO",
      appaterno: "REYES",
      apmaterno: "MORALES",
      completo: "LUIS ALBERTO REYES MORALES"
    },
    direccion: {
      calle: "BUENOS AIRES #429",
      comuna_id: 106,
      comuna: "La Granja"
    },
    contacto: {
      celular: 52794874,
      fono_fijo: 28586286
    },
    perfil: {
      renta: 260000,
      fecha_nacimiento: ISODate("1965-09-08T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "CASADO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 13050258,
    documento: {
      tipo: "RUN",
      numero: 13050258,
      dv: "0",
      formateado: "13.050.258-0"
    },
    nombre: {
      pnombre: "CARLOS",
      snombre: null,
      appaterno: "SALAS",
      apmaterno: "CORNEJO",
      completo: "CARLOS SALAS CORNEJO"
    },
    direccion: {
      calle: "VALLE DEL SOL Nº4028",
      comuna_id: 107,
      comuna: "La Pintana"
    },
    contacto: {
      celular: 85450443,
      fono_fijo: 22773144
    },
    perfil: {
      renta: 300000,
      fecha_nacimiento: ISODate("1977-09-09T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "DIVORCIADO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 13057574,
    documento: {
      tipo: "RUN",
      numero: 13057574,
      dv: "1",
      formateado: "13.057.574-1"
    },
    nombre: {
      pnombre: "ALEJANDRO",
      snombre: null,
      appaterno: "CORNEJO",
      apmaterno: "GONZALEZ",
      completo: "ALEJANDRO CORNEJO GONZALEZ"
    },
    direccion: {
      calle: "CIENCIAS #8442 P/BIAUT",
      comuna_id: 108,
      comuna: "Lo Espejo"
    },
    contacto: {
      celular: null,
      fono_fijo: 25586841
    },
    perfil: {
      renta: 400000,
      fecha_nacimiento: ISODate("1965-08-24T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "VIUDO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 13264443,
    documento: {
      tipo: "RUN",
      numero: 13264443,
      dv: "2",
      formateado: "13.264.443-2"
    },
    nombre: {
      pnombre: "MARIA",
      snombre: "DEL PILAR",
      appaterno: "GODOY",
      apmaterno: "SALINAS",
      completo: "MARIA DEL PILAR GODOY SALINAS"
    },
    direccion: {
      calle: "ALAMEDA #4272 DPTO. 104",
      comuna_id: 80,
      comuna: "Las Condes"
    },
    contacto: {
      celular: 55341874,
      fono_fijo: null
    },
    perfil: {
      renta: 200000,
      fecha_nacimiento: ISODate("1976-09-09T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "CASADO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12861354,
    documento: {
      tipo: "RUN",
      numero: 12861354,
      dv: "3",
      formateado: "12.861.354-3"
    },
    nombre: {
      pnombre: "FERNANDO",
      snombre: "OSVALDO",
      appaterno: "CADIZ",
      apmaterno: "SANDOVAL",
      completo: "FERNANDO OSVALDO CADIZ SANDOVAL"
    },
    direccion: {
      calle: "CALLE LUGO 4671 P.10 PAJARITO",
      comuna_id: 81,
      comuna: "Providencia"
    },
    contacto: {
      celular: 97773749,
      fono_fijo: 27445878
    },
    perfil: {
      renta: 200000,
      fecha_nacimiento: ISODate("1955-08-22T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "SOLTERO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12959989,
    documento: {
      tipo: "RUN",
      numero: 12959989,
      dv: "4",
      formateado: "12.959.989-4"
    },
    nombre: {
      pnombre: "PAMELA",
      snombre: "ANDREA",
      appaterno: "JEREZ",
      apmaterno: "CHACON",
      completo: "PAMELA ANDREA JEREZ CHACON"
    },
    direccion: {
      calle: "INES DE SUARES 220",
      comuna_id: 82,
      comuna: "Santiago"
    },
    contacto: {
      celular: 88122441,
      fono_fijo: 209388532
    },
    perfil: {
      renta: 600000,
      fecha_nacimiento: ISODate("1967-08-20T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "VIUDO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12721101,
    documento: {
      tipo: "RUN",
      numero: 12721101,
      dv: "5",
      formateado: "12.721.101-5"
    },
    nombre: {
      pnombre: "LEONEL",
      snombre: null,
      appaterno: "JORQUERA",
      apmaterno: "SANCHEZ",
      completo: "LEONEL JORQUERA SANCHEZ"
    },
    direccion: {
      calle: "ALMIRANTE RIVEROS #9653",
      comuna_id: 83,
      comuna: "Ñuñoa"
    },
    contacto: {
      celular: 62278556,
      fono_fijo: 25580425
    },
    perfil: {
      renta: 500000,
      fecha_nacimiento: ISODate("1969-08-21T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "SOLTERO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 10711069,
    documento: {
      tipo: "RUN",
      numero: 10711069,
      dv: "6",
      formateado: "10.711.069-6"
    },
    nombre: {
      pnombre: "VICTOR",
      snombre: "VLADIMIR",
      appaterno: "CISTERNAS",
      apmaterno: "SAAVEDRA",
      completo: "VICTOR VLADIMIR CISTERNAS SAAVEDRA"
    },
    direccion: {
      calle: "LAGO GRIS 4673 V/EL ALBA",
      comuna_id: 84,
      comuna: "Vitacura"
    },
    contacto: {
      celular: 75631102,
      fono_fijo: 26983708
    },
    perfil: {
      renta: 250000,
      fecha_nacimiento: ISODate("1963-08-22T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "CASADO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12871979,
    documento: {
      tipo: "RUN",
      numero: 12871979,
      dv: "7",
      formateado: "12.871.979-7"
    },
    nombre: {
      pnombre: "PAOLA",
      snombre: "NICOLE",
      appaterno: "RODRIGUEZ",
      apmaterno: "LEMUS",
      completo: "PAOLA NICOLE RODRIGUEZ LEMUS"
    },
    direccion: {
      calle: "JOAQUIN EDWARDS BELLO #10529",
      comuna_id: 85,
      comuna: "La Reina"
    },
    contacto: {
      celular: 76432652,
      fono_fijo: 25410073
    },
    perfil: {
      renta: 380000,
      fecha_nacimiento: ISODate("1967-08-23T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "DIVORCIADO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 10320840,
    documento: {
      tipo: "RUN",
      numero: 10320840,
      dv: "8",
      formateado: "10.320.840-8"
    },
    nombre: {
      pnombre: "JAIME",
      snombre: "GUILLERMO",
      appaterno: "DURAN",
      apmaterno: "REBOLLEDO",
      completo: "JAIME GUILLERMO DURAN REBOLLEDO"
    },
    direccion: {
      calle: "AV.3 PONIENTE 1548 V/VIENA",
      comuna_id: 86,
      comuna: "La Florida"
    },
    contacto: {
      celular: 67416145,
      fono_fijo: 25327648
    },
    perfil: {
      renta: 420000,
      fecha_nacimiento: ISODate("1964-08-24T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "VIUDO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 13034352,
    documento: {
      tipo: "RUN",
      numero: 13034352,
      dv: "9",
      formateado: "13.034.352-9"
    },
    nombre: {
      pnombre: "CLAUDIA",
      snombre: "DELFINA",
      appaterno: "MUñOZ",
      apmaterno: "ASCORRA",
      completo: "CLAUDIA DELFINA MUñOZ ASCORRA"
    },
    direccion: {
      calle: "LOS ÑANDUES #509 V/PAJARITOS",
      comuna_id: 87,
      comuna: "Maipú"
    },
    contacto: {
      celular: 65582082,
      fono_fijo: 22570673
    },
    perfil: {
      renta: 560000,
      fecha_nacimiento: ISODate("1971-08-25T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "SOLTERO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 10539484,
    documento: {
      tipo: "RUN",
      numero: 10539484,
      dv: "K",
      formateado: "10.539.484-K"
    },
    nombre: {
      pnombre: "JUAN",
      snombre: "CRISTOBAL",
      appaterno: "OSORIO",
      apmaterno: "MELLA",
      completo: "JUAN CRISTOBAL OSORIO MELLA"
    },
    direccion: {
      calle: "LO SALINAS 1695",
      comuna_id: 88,
      comuna: "Lo Barnechea"
    },
    contacto: {
      celular: 52811129,
      fono_fijo: 28213010
    },
    perfil: {
      renta: 400000,
      fecha_nacimiento: ISODate("1965-08-26T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "CASADO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12000035,
    documento: {
      tipo: "RUN",
      numero: 12000035,
      dv: "5",
      formateado: "12.000.035-5"
    },
    nombre: {
      pnombre: "MARIO",
      snombre: null,
      appaterno: "ROJAS",
      apmaterno: "ROJAS",
      completo: "MARIO ROJAS ROJAS"
    },
    direccion: {
      calle: "AV.I.CARRERA PINTO 1041",
      comuna_id: 89,
      comuna: "Macul"
    },
    contacto: {
      celular: 56832705,
      fono_fijo: 29988654
    },
    perfil: {
      renta: 300000,
      fecha_nacimiento: ISODate("1969-08-26T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "DIVORCIADO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 7108724,
    documento: {
      tipo: "RUN",
      numero: 7108724,
      dv: "6",
      formateado: "7.108.724-6"
    },
    nombre: {
      pnombre: "MARIA",
      snombre: "GRACIA",
      appaterno: "QUILODRAN",
      apmaterno: "GARCIA",
      completo: "MARIA GRACIA QUILODRAN GARCIA"
    },
    direccion: {
      calle: "PJE.VARSOVIA 1439 V/ESQUINA B.",
      comuna_id: 92,
      comuna: "Puente Alto"
    },
    contacto: {
      celular: 96255762,
      fono_fijo: 25382800
    },
    perfil: {
      renta: 200000,
      fecha_nacimiento: ISODate("1959-08-27T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "VIUDO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 13083936,
    documento: {
      tipo: "RUN",
      numero: 13083936,
      dv: "7",
      formateado: "13.083.936-7"
    },
    nombre: {
      pnombre: "RUTH",
      snombre: "ANTONIA",
      appaterno: "QUINTANA",
      apmaterno: "MARDONES",
      completo: "RUTH ANTONIA QUINTANA MARDONES"
    },
    direccion: {
      calle: "PASAJE LA RAIZ Nº10591",
      comuna_id: 94,
      comuna: "Estación Central"
    },
    contacto: {
      celular: 82936654,
      fono_fijo: null
    },
    perfil: {
      renta: 180000,
      fecha_nacimiento: ISODate("1970-08-28T00:00:00Z"),
      tipo_cliente: {
        codigo: "C",
        nombre: "Nacional"
      },
      estado_civil: "SOLTERO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12158268,
    documento: {
      tipo: "RUN",
      numero: 12158268,
      dv: "8",
      formateado: "12.158.268-8"
    },
    nombre: {
      pnombre: "ELIGIO",
      snombre: "RAUL",
      appaterno: "ERICES",
      apmaterno: "MOLINA",
      completo: "ELIGIO RAUL ERICES MOLINA"
    },
    direccion: {
      calle: "PJE.COLORADO 5528 DEPTO. 302",
      comuna_id: 95,
      comuna: "San Bernardo"
    },
    contacto: {
      celular: 76442200,
      fono_fijo: 25230176
    },
    perfil: {
      renta: 340000,
      fecha_nacimiento: ISODate("1969-08-29T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "CASADO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12946000,
    documento: {
      tipo: "RUN",
      numero: 12946000,
      dv: "9",
      formateado: "12.946.000-9"
    },
    nombre: {
      pnombre: "PAULA",
      snombre: "LUCIA",
      appaterno: "CASTILLO",
      apmaterno: "VALENCIA",
      completo: "PAULA LUCIA CASTILLO VALENCIA"
    },
    direccion: {
      calle: "LAS AMAPOLAS 1931 P/PEDRO MONT",
      comuna_id: 97,
      comuna: "La Cisterna"
    },
    contacto: {
      celular: 55311880,
      fono_fijo: 26833380
    },
    perfil: {
      renta: 260000,
      fecha_nacimiento: ISODate("1970-08-30T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "VIUDO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 13085998,
    documento: {
      tipo: "RUN",
      numero: 13085998,
      dv: "0",
      formateado: "13.085.998-0"
    },
    nombre: {
      pnombre: "OSCAR",
      snombre: "IGNACIO",
      appaterno: "SUAZO",
      apmaterno: "RIQUELME",
      completo: "OSCAR IGNACIO SUAZO RIQUELME"
    },
    direccion: {
      calle: "PJE.PAULINA 1678 V/BLANCA",
      comuna_id: 98,
      comuna: "Quilicura"
    },
    contacto: {
      celular: 65351928,
      fono_fijo: 25111798
    },
    perfil: {
      renta: 300000,
      fecha_nacimiento: ISODate("1948-08-23T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "SOLTERO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 13032090,
    documento: {
      tipo: "RUN",
      numero: 13032090,
      dv: "1",
      formateado: "13.032.090-1"
    },
    nombre: {
      pnombre: "JUAN",
      snombre: "EDUARDO",
      appaterno: "GONZALEZ",
      apmaterno: "JOFRE",
      completo: "JUAN EDUARDO GONZALEZ JOFRE"
    },
    direccion: {
      calle: "PJE.LOS TILOS 8926 P/L.BELTRAN",
      comuna_id: 99,
      comuna: "Quinta Normal"
    },
    contacto: {
      celular: 67765258,
      fono_fijo: 26446917
    },
    perfil: {
      renta: 1200000,
      fecha_nacimiento: ISODate("1972-08-31T00:00:00Z"),
      tipo_cliente: {
        codigo: "D",
        nombre: "Extranjero"
      },
      estado_civil: "CASADO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 10293552,
    documento: {
      tipo: "RUN",
      numero: 10293552,
      dv: "2",
      formateado: "10.293.552-2"
    },
    nombre: {
      pnombre: "JOSE",
      snombre: null,
      appaterno: "FRITIS",
      apmaterno: "CHAMBLAS",
      completo: "JOSE FRITIS CHAMBLAS"
    },
    direccion: {
      calle: "PEDRO AGUIRRE CERDA 5962",
      comuna_id: 106,
      comuna: "La Granja"
    },
    contacto: {
      celular: null,
      fono_fijo: 26252858
    },
    perfil: {
      renta: 500000,
      fecha_nacimiento: ISODate("1967-09-01T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "DIVORCIADO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12960006,
    documento: {
      tipo: "RUN",
      numero: 12960006,
      dv: "3",
      formateado: "12.960.006-3"
    },
    nombre: {
      pnombre: "JOSE",
      snombre: "ANTONIO",
      appaterno: "MARILLANCA",
      apmaterno: "CARVAJAL",
      completo: "JOSE ANTONIO MARILLANCA CARVAJAL"
    },
    direccion: {
      calle: "SITIO 37B PINTUE LAGUNA ACULEO",
      comuna_id: 107,
      comuna: "La Pintana"
    },
    contacto: {
      celular: null,
      fono_fijo: 28249080
    },
    perfil: {
      renta: 320000,
      fecha_nacimiento: ISODate("1955-08-24T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "VIUDO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 10776845,
    documento: {
      tipo: "RUN",
      numero: 10776845,
      dv: "4",
      formateado: "10.776.845-4"
    },
    nombre: {
      pnombre: "HECTOR",
      snombre: "MAURICIO",
      appaterno: "NAVARRO",
      apmaterno: "VELASQUEZ",
      completo: "HECTOR MAURICIO NAVARRO VELASQUEZ"
    },
    direccion: {
      calle: "PJE. CAPRI 909 B/5 DEPTO. 103",
      comuna_id: 108,
      comuna: "Lo Espejo"
    },
    contacto: {
      celular: 52893123,
      fono_fijo: null
    },
    perfil: {
      renta: 160000,
      fecha_nacimiento: ISODate("1971-08-21T00:00:00Z"),
      tipo_cliente: {
        codigo: "C",
        nombre: "Nacional"
      },
      estado_civil: "SOLTERO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12407575,
    documento: {
      tipo: "RUN",
      numero: 12407575,
      dv: "5",
      formateado: "12.407.575-5"
    },
    nombre: {
      pnombre: "MARCELA",
      snombre: "CAROLINA",
      appaterno: "GONZALEZ",
      apmaterno: "LILLO",
      completo: "MARCELA CAROLINA GONZALEZ LILLO"
    },
    direccion: {
      calle: "RODRIGO DE ARAYA 4871 DEPTO. 14",
      comuna_id: 80,
      comuna: "Las Condes"
    },
    contacto: {
      celular: 55285702,
      fono_fijo: null
    },
    perfil: {
      renta: 240000,
      fecha_nacimiento: ISODate("1971-09-02T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "CASADO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 14319236,
    documento: {
      tipo: "RUN",
      numero: 14319236,
      dv: "K",
      formateado: "14.319.236-K"
    },
    nombre: {
      pnombre: "OSCAR",
      snombre: "RAUL",
      appaterno: "ARRIARAN",
      apmaterno: "ROJAS",
      completo: "OSCAR RAUL ARRIARAN ROJAS"
    },
    direccion: {
      calle: "12 DE FEBRERO 850",
      comuna_id: 81,
      comuna: "Providencia"
    },
    contacto: {
      celular: 8491680,
      fono_fijo: 28580076
    },
    perfil: {
      renta: 260000,
      fecha_nacimiento: ISODate("1979-09-03T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "DIVORCIADO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 11339557,
    documento: {
      tipo: "RUN",
      numero: 11339557,
      dv: "0",
      formateado: "11.339.557-0"
    },
    nombre: {
      pnombre: "IVONNE",
      snombre: null,
      appaterno: "BUSTOS",
      apmaterno: "MARTINEZ",
      completo: "IVONNE BUSTOS MARTINEZ"
    },
    direccion: {
      calle: "ALDUNATE 1932",
      comuna_id: 82,
      comuna: "Santiago"
    },
    contacto: {
      celular: 92871989,
      fono_fijo: 25540604
    },
    perfil: {
      renta: 560000,
      fecha_nacimiento: ISODate("1968-09-04T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "VIUDO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 11749379,
    documento: {
      tipo: "RUN",
      numero: 11749379,
      dv: "1",
      formateado: "11.749.379-1"
    },
    nombre: {
      pnombre: "FABIOLA",
      snombre: "MELINA",
      appaterno: "MORALES",
      apmaterno: "ZAMORANO",
      completo: "FABIOLA MELINA MORALES ZAMORANO"
    },
    direccion: {
      calle: "EL QUETZAL 675",
      comuna_id: 83,
      comuna: "Ñuñoa"
    },
    contacto: {
      celular: 95292190,
      fono_fijo: 25557973
    },
    perfil: {
      renta: 400000,
      fecha_nacimiento: ISODate("1967-09-05T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "SOLTERO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12270989,
    documento: {
      tipo: "RUN",
      numero: 12270989,
      dv: "2",
      formateado: "12.270.989-2"
    },
    nombre: {
      pnombre: "MAURICIO",
      snombre: "ANTONIO",
      appaterno: "RAMIREZ",
      apmaterno: "CARDENAS",
      completo: "MAURICIO ANTONIO RAMIREZ CARDENAS"
    },
    direccion: {
      calle: "CALLE LOS NOGALES 9583",
      comuna_id: 84,
      comuna: "Vitacura"
    },
    contacto: {
      celular: 66431810,
      fono_fijo: 25271068
    },
    perfil: {
      renta: 300000,
      fecha_nacimiento: ISODate("1969-09-06T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "CASADO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 14254526,
    documento: {
      tipo: "RUN",
      numero: 14254526,
      dv: "3",
      formateado: "14.254.526-3"
    },
    nombre: {
      pnombre: "ERIC",
      snombre: "FELIPE",
      appaterno: "MARTINEZ",
      apmaterno: "RODRIGUEZ",
      completo: "ERIC FELIPE MARTINEZ RODRIGUEZ"
    },
    direccion: {
      calle: "PJE.LAGO RAPEL 1297 V/SENDERO",
      comuna_id: 85,
      comuna: "La Reina"
    },
    contacto: {
      celular: 58152298,
      fono_fijo: 22919311
    },
    perfil: {
      renta: 200000,
      fecha_nacimiento: ISODate("1977-09-07T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "DIVORCIADO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12820018,
    documento: {
      tipo: "RUN",
      numero: 12820018,
      dv: "4",
      formateado: "12.820.018-4"
    },
    nombre: {
      pnombre: "ALEXANDER",
      snombre: null,
      appaterno: "ACEVEDO",
      apmaterno: "SANDOVAL",
      completo: "ALEXANDER ACEVEDO SANDOVAL"
    },
    direccion: {
      calle: "LAS CODORNICES 2963-H DPTO. 21",
      comuna_id: 86,
      comuna: "La Florida"
    },
    contacto: {
      celular: 85286676,
      fono_fijo: 22836901
    },
    perfil: {
      renta: 180000,
      fecha_nacimiento: ISODate("1967-09-08T00:00:00Z"),
      tipo_cliente: {
        codigo: "C",
        nombre: "Nacional"
      },
      estado_civil: "VIUDO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 12468736,
    documento: {
      tipo: "RUN",
      numero: 12468736,
      dv: "5",
      formateado: "12.468.736-5"
    },
    nombre: {
      pnombre: "OSVALDO",
      snombre: "ALEXIS",
      appaterno: "GONZALEZ",
      apmaterno: "MUÑOZ",
      completo: "OSVALDO ALEXIS GONZALEZ MUÑOZ"
    },
    direccion: {
      calle: "MARIA LUISA BOMBAL 384",
      comuna_id: 87,
      comuna: "Maipú"
    },
    contacto: {
      celular: 95577263,
      fono_fijo: 27414835
    },
    perfil: {
      renta: 340000,
      fecha_nacimiento: ISODate("1972-09-09T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "SOLTERO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 13088742,
    documento: {
      tipo: "RUN",
      numero: 13088742,
      dv: "6",
      formateado: "13.088.742-6"
    },
    nombre: {
      pnombre: "CAROLINA",
      snombre: "ANDREA",
      appaterno: "CID",
      apmaterno: "PADILLA",
      completo: "CAROLINA ANDREA CID PADILLA"
    },
    direccion: {
      calle: "AV.FRATERNAL 3910",
      comuna_id: 88,
      comuna: "Lo Barnechea"
    },
    contacto: {
      celular: 77764463,
      fono_fijo: 25225759
    },
    perfil: {
      renta: 260000,
      fecha_nacimiento: ISODate("1967-09-10T00:00:00Z"),
      tipo_cliente: {
        codigo: "B",
        nombre: "VIP"
      },
      estado_civil: "CASADO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  },
  {
    _id: 13455413,
    documento: {
      tipo: "RUN",
      numero: 13455413,
      dv: "7",
      formateado: "13.455.413-7"
    },
    nombre: {
      pnombre: "CRISTIAN",
      snombre: null,
      appaterno: "JIMENEZ",
      apmaterno: "PINILLA",
      completo: "CRISTIAN JIMENEZ PINILLA"
    },
    direccion: {
      calle: "RICARDO CUMMING 1346 CASA 13",
      comuna_id: 89,
      comuna: "Macul"
    },
    contacto: {
      celular: 67783253,
      fono_fijo: 86966329
    },
    perfil: {
      renta: 300000,
      fecha_nacimiento: ISODate("1970-08-23T00:00:00Z"),
      tipo_cliente: {
        codigo: "A",
        nombre: "Socio"
      },
      estado_civil: "DIVORCIADO"
    },
    estadisticas: {
      arriendos_total: 0,
      arriendos_finalizados: 0,
      arriendos_activos: 0,
      arriendos_reservados: 0,
      monto_total: 0,
      ticket_promedio: 0,
      ultima_renta: null,
      categoria: "OCASIONAL / NUEVO",
      actualizado_en: ISODate("2026-11-24T09:00:00Z")
    }
  }
];
const camiones = [
  {
    _id: "AA1001",
    color: "Rojo",
    motor: "2.6",
    anio: 2023,
    tipo: {
      codigo: "D",
      nombre: "Trailer",
      capacidad_ton: 30
    },
    marca: {
      id: 10,
      nombre: "Toyota"
    },
    tarifas: {
      valor_dia: 23000,
      garantia_dia: null,
      moneda: "CLP"
    },
    responsable: {
      run: 11745244,
      nombre: "KARINA SOFIA VENEGAS SOTO"
    },
    estado: "DISPONIBLE",
    kilometraje: 93000,
    mantenciones: [
      {
        fecha: ISODate("2026-01-20T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 81000,
        costo: 195000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-09-10T00:00:00Z"),
        tipo: "CORRECTIVA",
        kilometraje: 87000,
        costo: 270000,
        taller: "Taller Central Truck Rental"
      }
    ],
    ultima_mantencion: ISODate("2026-09-10T00:00:00Z"),
    creado_en: ISODate("2024-01-15T00:00:00Z")
  },
  {
    _id: "BC1002",
    color: "Azul",
    motor: "3.4",
    anio: 2018,
    tipo: {
      codigo: "B",
      nombre: "Frigorífico",
      capacidad_ton: 8
    },
    marca: {
      id: 10,
      nombre: "Toyota"
    },
    tarifas: {
      valor_dia: 24000,
      garantia_dia: 200000,
      moneda: "CLP"
    },
    responsable: {
      run: 12113369,
      nombre: "NANCY ROMERO DIAZ"
    },
    estado: "DISPONIBLE",
    kilometraje: 180800,
    mantenciones: [
      {
        fecha: ISODate("2025-06-15T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 162800,
        costo: 123000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-01-20T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 168800,
        costo: 198000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-09-10T00:00:00Z"),
        tipo: "CORRECTIVA",
        kilometraje: 174800,
        costo: 273000,
        taller: "Taller Central Truck Rental"
      }
    ],
    ultima_mantencion: ISODate("2026-09-10T00:00:00Z"),
    creado_en: ISODate("2024-01-15T00:00:00Z")
  },
  {
    _id: "VV1003",
    color: "Verde",
    motor: "2.7",
    anio: 2021,
    tipo: {
      codigo: "A",
      nombre: "Tradicional 6 Toneladas",
      capacidad_ton: 6
    },
    marca: {
      id: 20,
      nombre: "WMW"
    },
    tarifas: {
      valor_dia: 35000,
      garantia_dia: 250000,
      moneda: "CLP"
    },
    responsable: {
      run: 12456905,
      nombre: "JORGE FERNANDO CANALES BASTIAS"
    },
    estado: "DISPONIBLE",
    kilometraje: 132600,
    mantenciones: [
      {
        fecha: ISODate("2025-06-15T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 114600,
        costo: 126000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-01-20T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 120600,
        costo: 201000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-09-10T00:00:00Z"),
        tipo: "CORRECTIVA",
        kilometraje: 126600,
        costo: 276000,
        taller: "Taller Central Truck Rental"
      }
    ],
    ultima_mantencion: ISODate("2026-09-10T00:00:00Z"),
    creado_en: ISODate("2024-01-15T00:00:00Z")
  },
  {
    _id: "FFDD23",
    color: "Blanco",
    motor: "2.3",
    anio: 2023,
    tipo: {
      codigo: "B",
      nombre: "Frigorífico",
      capacidad_ton: 8
    },
    marca: {
      id: 30,
      nombre: "Mercedes Benz"
    },
    tarifas: {
      valor_dia: 60000,
      garantia_dia: 300000,
      moneda: "CLP"
    },
    responsable: {
      run: 11745244,
      nombre: "KARINA SOFIA VENEGAS SOTO"
    },
    estado: "DISPONIBLE",
    kilometraje: 101400,
    mantenciones: [
      {
        fecha: ISODate("2026-01-20T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 89400,
        costo: 204000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-09-10T00:00:00Z"),
        tipo: "CORRECTIVA",
        kilometraje: 95400,
        costo: 279000,
        taller: "Taller Central Truck Rental"
      }
    ],
    ultima_mantencion: ISODate("2026-09-10T00:00:00Z"),
    creado_en: ISODate("2024-01-15T00:00:00Z")
  },
  {
    _id: "ASEW11",
    color: "Pardo",
    motor: "2.1",
    anio: 2026,
    tipo: {
      codigo: "C",
      nombre: "Camión 3/4",
      capacidad_ton: 3
    },
    marca: {
      id: 40,
      nombre: "Citroen"
    },
    tarifas: {
      valor_dia: 14500,
      garantia_dia: 145000,
      moneda: "CLP"
    },
    responsable: {
      run: 11745244,
      nombre: "KARINA SOFIA VENEGAS SOTO"
    },
    estado: "MANTENCION",
    kilometraje: 53200,
    mantenciones: [
      {
        fecha: ISODate("2025-06-15T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 35200,
        costo: 132000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-01-20T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 41200,
        costo: 207000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-09-10T00:00:00Z"),
        tipo: "CORRECTIVA",
        kilometraje: 47200,
        costo: 282000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-11-15T00:00:00Z"),
        tipo: "CORRECTIVA",
        kilometraje: 53200,
        costo: 480000,
        taller: "Taller Central Truck Rental"
      }
    ],
    ultima_mantencion: ISODate("2026-11-15T00:00:00Z"),
    creado_en: ISODate("2024-01-15T00:00:00Z")
  },
  {
    _id: "AZ1001",
    color: "Negro",
    motor: "2.6",
    anio: 2023,
    tipo: {
      codigo: "A",
      nombre: "Tradicional 6 Toneladas",
      capacidad_ton: 6
    },
    marca: {
      id: 40,
      nombre: "Citroen"
    },
    tarifas: {
      valor_dia: 23000,
      garantia_dia: 300000,
      moneda: "CLP"
    },
    responsable: {
      run: 12888868,
      nombre: "JOSE PATRICIO PAEZ MACMILLAN"
    },
    estado: "DISPONIBLE",
    kilometraje: 107000,
    mantenciones: [
      {
        fecha: ISODate("2025-06-15T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 89000,
        costo: 135000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-01-20T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 95000,
        costo: 210000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-09-10T00:00:00Z"),
        tipo: "CORRECTIVA",
        kilometraje: 101000,
        costo: 285000,
        taller: "Taller Central Truck Rental"
      }
    ],
    ultima_mantencion: ISODate("2026-09-10T00:00:00Z"),
    creado_en: ISODate("2024-01-15T00:00:00Z")
  },
  {
    _id: "EC1002",
    color: "Azul",
    motor: "3.4",
    anio: 2018,
    tipo: {
      codigo: "B",
      nombre: "Frigorífico",
      capacidad_ton: 8
    },
    marca: {
      id: 50,
      nombre: "Nissan"
    },
    tarifas: {
      valor_dia: 24000,
      garantia_dia: 150000,
      moneda: "CLP"
    },
    responsable: {
      run: 12113369,
      nombre: "NANCY ROMERO DIAZ"
    },
    estado: "DISPONIBLE",
    kilometraje: 194800,
    mantenciones: [
      {
        fecha: ISODate("2026-01-20T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 182800,
        costo: 213000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-09-10T00:00:00Z"),
        tipo: "CORRECTIVA",
        kilometraje: 188800,
        costo: 288000,
        taller: "Taller Central Truck Rental"
      }
    ],
    ultima_mantencion: ISODate("2026-09-10T00:00:00Z"),
    creado_en: ISODate("2024-01-15T00:00:00Z")
  },
  {
    _id: "AXDD23",
    color: "Blanco",
    motor: "2.3",
    anio: 2024,
    tipo: {
      codigo: "B",
      nombre: "Frigorífico",
      capacidad_ton: 8
    },
    marca: {
      id: 60,
      nombre: "Ford"
    },
    tarifas: {
      valor_dia: 60000,
      garantia_dia: 150000,
      moneda: "CLP"
    },
    responsable: {
      run: 11745244,
      nombre: "KARINA SOFIA VENEGAS SOTO"
    },
    estado: "DISPONIBLE",
    kilometraje: 95600,
    mantenciones: [
      {
        fecha: ISODate("2025-06-15T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 77600,
        costo: 141000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-01-20T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 83600,
        costo: 216000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-09-10T00:00:00Z"),
        tipo: "CORRECTIVA",
        kilometraje: 89600,
        costo: 291000,
        taller: "Taller Central Truck Rental"
      }
    ],
    ultima_mantencion: ISODate("2026-09-10T00:00:00Z"),
    creado_en: ISODate("2024-01-15T00:00:00Z")
  },
  {
    _id: "AS4411",
    color: "Pardo",
    motor: "2.1",
    anio: 2026,
    tipo: {
      codigo: "C",
      nombre: "Camión 3/4",
      capacidad_ton: 3
    },
    marca: {
      id: 70,
      nombre: "DFM"
    },
    tarifas: {
      valor_dia: 14500,
      garantia_dia: 130000,
      moneda: "CLP"
    },
    responsable: {
      run: 12811094,
      nombre: "PAULA ANDREA MOLINA GONZALEZ"
    },
    estado: "DISPONIBLE",
    kilometraje: 64400,
    mantenciones: [
      {
        fecha: ISODate("2025-06-15T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 46400,
        costo: 144000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-01-20T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 52400,
        costo: 219000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-09-10T00:00:00Z"),
        tipo: "CORRECTIVA",
        kilometraje: 58400,
        costo: 294000,
        taller: "Taller Central Truck Rental"
      }
    ],
    ultima_mantencion: ISODate("2026-09-10T00:00:00Z"),
    creado_en: ISODate("2024-01-15T00:00:00Z")
  },
  {
    _id: "FG1001",
    color: "Rojo",
    motor: "2.6",
    anio: 2023,
    tipo: {
      codigo: "A",
      nombre: "Tradicional 6 Toneladas",
      capacidad_ton: 6
    },
    marca: {
      id: 80,
      nombre: "Kia"
    },
    tarifas: {
      valor_dia: 23000,
      garantia_dia: 135000,
      moneda: "CLP"
    },
    responsable: {
      run: 11745244,
      nombre: "KARINA SOFIA VENEGAS SOTO"
    },
    estado: "DISPONIBLE",
    kilometraje: 118200,
    mantenciones: [
      {
        fecha: ISODate("2026-01-20T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 106200,
        costo: 222000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-09-10T00:00:00Z"),
        tipo: "CORRECTIVA",
        kilometraje: 112200,
        costo: 297000,
        taller: "Taller Central Truck Rental"
      }
    ],
    ultima_mantencion: ISODate("2026-09-10T00:00:00Z"),
    creado_en: ISODate("2024-01-15T00:00:00Z")
  },
  {
    _id: "BE1002",
    color: "Azul",
    motor: "3.4",
    anio: 2018,
    tipo: {
      codigo: "B",
      nombre: "Frigorífico",
      capacidad_ton: 8
    },
    marca: {
      id: 90,
      nombre: "Lada"
    },
    tarifas: {
      valor_dia: 24000,
      garantia_dia: 140000,
      moneda: "CLP"
    },
    responsable: {
      run: 12113369,
      nombre: "NANCY ROMERO DIAZ"
    },
    estado: "DISPONIBLE",
    kilometraje: 206000,
    mantenciones: [
      {
        fecha: ISODate("2025-06-15T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 188000,
        costo: 150000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-01-20T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 194000,
        costo: 225000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-09-10T00:00:00Z"),
        tipo: "CORRECTIVA",
        kilometraje: 200000,
        costo: 300000,
        taller: "Taller Central Truck Rental"
      }
    ],
    ultima_mantencion: ISODate("2026-09-10T00:00:00Z"),
    creado_en: ISODate("2024-01-15T00:00:00Z")
  },
  {
    _id: "VY1003",
    color: "Verde",
    motor: "2.7",
    anio: 2021,
    tipo: {
      codigo: "A",
      nombre: "Tradicional 6 Toneladas",
      capacidad_ton: 6
    },
    marca: {
      id: 40,
      nombre: "Citroen"
    },
    tarifas: {
      valor_dia: 35000,
      garantia_dia: 170000,
      moneda: "CLP"
    },
    responsable: {
      run: 11630572,
      nombre: "GUSTAVO ESTEBAN ARAVENA HERBAGE"
    },
    estado: "DISPONIBLE",
    kilometraje: 157800,
    mantenciones: [
      {
        fecha: ISODate("2025-06-15T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 139800,
        costo: 153000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-01-20T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 145800,
        costo: 228000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-09-10T00:00:00Z"),
        tipo: "CORRECTIVA",
        kilometraje: 151800,
        costo: 303000,
        taller: "Taller Central Truck Rental"
      }
    ],
    ultima_mantencion: ISODate("2026-09-10T00:00:00Z"),
    creado_en: ISODate("2024-01-15T00:00:00Z")
  },
  {
    _id: "FDDD23",
    color: "Blanco",
    motor: "2.3",
    anio: 2024,
    tipo: {
      codigo: "B",
      nombre: "Frigorífico",
      capacidad_ton: 8
    },
    marca: {
      id: 20,
      nombre: "WMW"
    },
    tarifas: {
      valor_dia: 60000,
      garantia_dia: 50000,
      moneda: "CLP"
    },
    responsable: {
      run: 11745244,
      nombre: "KARINA SOFIA VENEGAS SOTO"
    },
    estado: "DISPONIBLE",
    kilometraje: 109600,
    mantenciones: [
      {
        fecha: ISODate("2026-01-20T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 97600,
        costo: 231000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-09-10T00:00:00Z"),
        tipo: "CORRECTIVA",
        kilometraje: 103600,
        costo: 306000,
        taller: "Taller Central Truck Rental"
      }
    ],
    ultima_mantencion: ISODate("2026-09-10T00:00:00Z"),
    creado_en: ISODate("2024-01-15T00:00:00Z")
  },
  {
    _id: "ASEE11",
    color: "Pardo",
    motor: "2.1",
    anio: 2026,
    tipo: {
      codigo: "C",
      nombre: "Camión 3/4",
      capacidad_ton: 3
    },
    marca: {
      id: 40,
      nombre: "Citroen"
    },
    tarifas: {
      valor_dia: 14500,
      garantia_dia: 145000,
      moneda: "CLP"
    },
    responsable: {
      run: 11745244,
      nombre: "KARINA SOFIA VENEGAS SOTO"
    },
    estado: "DISPONIBLE",
    kilometraje: 78400,
    mantenciones: [
      {
        fecha: ISODate("2025-06-15T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 60400,
        costo: 159000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-01-20T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 66400,
        costo: 234000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-09-10T00:00:00Z"),
        tipo: "CORRECTIVA",
        kilometraje: 72400,
        costo: 309000,
        taller: "Taller Central Truck Rental"
      }
    ],
    ultima_mantencion: ISODate("2026-09-10T00:00:00Z"),
    creado_en: ISODate("2024-01-15T00:00:00Z")
  },
  {
    _id: "FR1001",
    color: "Rojo",
    motor: "2.6",
    anio: 2023,
    tipo: {
      codigo: "A",
      nombre: "Tradicional 6 Toneladas",
      capacidad_ton: 6
    },
    marca: {
      id: 60,
      nombre: "Ford"
    },
    tarifas: {
      valor_dia: 23000,
      garantia_dia: 135000,
      moneda: "CLP"
    },
    responsable: {
      run: 11745244,
      nombre: "KARINA SOFIA VENEGAS SOTO"
    },
    estado: "DISPONIBLE",
    kilometraje: 132200,
    mantenciones: [
      {
        fecha: ISODate("2025-06-15T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 114200,
        costo: 162000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-01-20T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 120200,
        costo: 237000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-09-10T00:00:00Z"),
        tipo: "CORRECTIVA",
        kilometraje: 126200,
        costo: 312000,
        taller: "Taller Central Truck Rental"
      }
    ],
    ultima_mantencion: ISODate("2026-09-10T00:00:00Z"),
    creado_en: ISODate("2024-01-15T00:00:00Z")
  },
  {
    _id: "WE1002",
    color: "Azul",
    motor: "3.4",
    anio: 2019,
    tipo: {
      codigo: "B",
      nombre: "Frigorífico",
      capacidad_ton: 8
    },
    marca: {
      id: 80,
      nombre: "Kia"
    },
    tarifas: {
      valor_dia: 24000,
      garantia_dia: 140000,
      moneda: "CLP"
    },
    responsable: {
      run: 12113369,
      nombre: "NANCY ROMERO DIAZ"
    },
    estado: "DISPONIBLE",
    kilometraje: 203000,
    mantenciones: [
      {
        fecha: ISODate("2026-01-20T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 191000,
        costo: 240000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-09-10T00:00:00Z"),
        tipo: "CORRECTIVA",
        kilometraje: 197000,
        costo: 315000,
        taller: "Taller Central Truck Rental"
      }
    ],
    ultima_mantencion: ISODate("2026-09-10T00:00:00Z"),
    creado_en: ISODate("2024-01-15T00:00:00Z")
  },
  {
    _id: "TY1003",
    color: "Verde",
    motor: "2.7",
    anio: 2022,
    tipo: {
      codigo: "A",
      nombre: "Tradicional 6 Toneladas",
      capacidad_ton: 6
    },
    marca: {
      id: 90,
      nombre: "Lada"
    },
    tarifas: {
      valor_dia: 35000,
      garantia_dia: 170000,
      moneda: "CLP"
    },
    responsable: {
      run: 12456905,
      nombre: "JORGE FERNANDO CANALES BASTIAS"
    },
    estado: "ARRENDADO",
    kilometraje: 154800,
    mantenciones: [
      {
        fecha: ISODate("2025-06-15T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 136800,
        costo: 168000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-01-20T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 142800,
        costo: 243000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-09-10T00:00:00Z"),
        tipo: "CORRECTIVA",
        kilometraje: 148800,
        costo: 318000,
        taller: "Taller Central Truck Rental"
      }
    ],
    ultima_mantencion: ISODate("2026-09-10T00:00:00Z"),
    creado_en: ISODate("2024-01-15T00:00:00Z")
  },
  {
    _id: "FXDD23",
    color: "Blanco",
    motor: "2.3",
    anio: 2024,
    tipo: {
      codigo: "B",
      nombre: "Frigorífico",
      capacidad_ton: 8
    },
    marca: {
      id: 20,
      nombre: "WMW"
    },
    tarifas: {
      valor_dia: 60000,
      garantia_dia: 150000,
      moneda: "CLP"
    },
    responsable: {
      run: 11649964,
      nombre: "MARTA PATRICIA GALVEZ CASTRO"
    },
    estado: "DISPONIBLE",
    kilometraje: 123600,
    mantenciones: [
      {
        fecha: ISODate("2025-06-15T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 105600,
        costo: 171000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-01-20T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 111600,
        costo: 246000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-09-10T00:00:00Z"),
        tipo: "CORRECTIVA",
        kilometraje: 117600,
        costo: 321000,
        taller: "Taller Central Truck Rental"
      }
    ],
    ultima_mantencion: ISODate("2026-09-10T00:00:00Z"),
    creado_en: ISODate("2024-01-15T00:00:00Z")
  },
  {
    _id: "ASEZ11",
    color: "Pardo",
    motor: "2.1",
    anio: 2026,
    tipo: {
      codigo: "C",
      nombre: "Camión 3/4",
      capacidad_ton: 3
    },
    marca: {
      id: 10,
      nombre: "Toyota"
    },
    tarifas: {
      valor_dia: 14500,
      garantia_dia: null,
      moneda: "CLP"
    },
    responsable: {
      run: 11630572,
      nombre: "GUSTAVO ESTEBAN ARAVENA HERBAGE"
    },
    estado: "DISPONIBLE",
    kilometraje: 92400,
    mantenciones: [
      {
        fecha: ISODate("2026-01-20T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 80400,
        costo: 249000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-09-10T00:00:00Z"),
        tipo: "CORRECTIVA",
        kilometraje: 86400,
        costo: 324000,
        taller: "Taller Central Truck Rental"
      }
    ],
    ultima_mantencion: ISODate("2026-09-10T00:00:00Z"),
    creado_en: ISODate("2024-01-15T00:00:00Z")
  },
  {
    _id: "GG1001",
    color: "Rojo",
    motor: "2.6",
    anio: 2023,
    tipo: {
      codigo: "A",
      nombre: "Tradicional 6 Toneladas",
      capacidad_ton: 6
    },
    marca: {
      id: 10,
      nombre: "Toyota"
    },
    tarifas: {
      valor_dia: 23000,
      garantia_dia: 135000,
      moneda: "CLP"
    },
    responsable: {
      run: 11745244,
      nombre: "KARINA SOFIA VENEGAS SOTO"
    },
    estado: "DISPONIBLE",
    kilometraje: 146200,
    mantenciones: [
      {
        fecha: ISODate("2025-06-15T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 128200,
        costo: 177000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-01-20T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 134200,
        costo: 252000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-09-10T00:00:00Z"),
        tipo: "CORRECTIVA",
        kilometraje: 140200,
        costo: 327000,
        taller: "Taller Central Truck Rental"
      }
    ],
    ultima_mantencion: ISODate("2026-09-10T00:00:00Z"),
    creado_en: ISODate("2024-01-15T00:00:00Z")
  },
  {
    _id: "BT1002",
    color: "Azul",
    motor: "3.4",
    anio: 2020,
    tipo: {
      codigo: "B",
      nombre: "Frigorífico",
      capacidad_ton: 8
    },
    marca: {
      id: 20,
      nombre: "WMW"
    },
    tarifas: {
      valor_dia: 24000,
      garantia_dia: 140000,
      moneda: "CLP"
    },
    responsable: {
      run: 12113369,
      nombre: "NANCY ROMERO DIAZ"
    },
    estado: "ARRENDADO",
    kilometraje: 200000,
    mantenciones: [
      {
        fecha: ISODate("2025-06-15T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 182000,
        costo: 180000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-01-20T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 188000,
        costo: 255000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-09-10T00:00:00Z"),
        tipo: "CORRECTIVA",
        kilometraje: 194000,
        costo: 330000,
        taller: "Taller Central Truck Rental"
      }
    ],
    ultima_mantencion: ISODate("2026-09-10T00:00:00Z"),
    creado_en: ISODate("2024-01-15T00:00:00Z")
  },
  {
    _id: "VR1003",
    color: "Verde",
    motor: "2.7",
    anio: 2021,
    tipo: {
      codigo: "A",
      nombre: "Tradicional 6 Toneladas",
      capacidad_ton: 6
    },
    marca: {
      id: 30,
      nombre: "Mercedes Benz"
    },
    tarifas: {
      valor_dia: 35000,
      garantia_dia: 170000,
      moneda: "CLP"
    },
    responsable: {
      run: 12272880,
      nombre: "MARCO LAPAZ SEPULVEDA"
    },
    estado: "DISPONIBLE",
    kilometraje: 185800,
    mantenciones: [
      {
        fecha: ISODate("2026-01-20T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 173800,
        costo: 258000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-09-10T00:00:00Z"),
        tipo: "CORRECTIVA",
        kilometraje: 179800,
        costo: 333000,
        taller: "Taller Central Truck Rental"
      }
    ],
    ultima_mantencion: ISODate("2026-09-10T00:00:00Z"),
    creado_en: ISODate("2024-01-15T00:00:00Z")
  },
  {
    _id: "AQDD04",
    color: "Platino",
    motor: "3.1",
    anio: 2024,
    tipo: {
      codigo: "A",
      nombre: "Tradicional 6 Toneladas",
      capacidad_ton: 6
    },
    marca: {
      id: 50,
      nombre: "Nissan"
    },
    tarifas: {
      valor_dia: 37500,
      garantia_dia: 145000,
      moneda: "CLP"
    },
    responsable: {
      run: 12466553,
      nombre: "MARIA TERESA VIDAL PEREZ"
    },
    estado: "DISPONIBLE",
    kilometraje: 137600,
    mantenciones: [
      {
        fecha: ISODate("2025-06-15T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 119600,
        costo: 186000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-01-20T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 125600,
        costo: 261000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-09-10T00:00:00Z"),
        tipo: "CORRECTIVA",
        kilometraje: 131600,
        costo: 336000,
        taller: "Taller Central Truck Rental"
      }
    ],
    ultima_mantencion: ISODate("2026-09-10T00:00:00Z"),
    creado_en: ISODate("2024-01-15T00:00:00Z")
  },
  {
    _id: "OPDD23",
    color: "Blanco",
    motor: "2.3",
    anio: 2023,
    tipo: {
      codigo: "B",
      nombre: "Frigorífico",
      capacidad_ton: 8
    },
    marca: {
      id: 60,
      nombre: "Ford"
    },
    tarifas: {
      valor_dia: 60000,
      garantia_dia: null,
      moneda: "CLP"
    },
    responsable: {
      run: 11745244,
      nombre: "KARINA SOFIA VENEGAS SOTO"
    },
    estado: "MANTENCION",
    kilometraje: 157400,
    mantenciones: [
      {
        fecha: ISODate("2025-06-15T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 139400,
        costo: 189000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-01-20T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 145400,
        costo: 264000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-09-10T00:00:00Z"),
        tipo: "CORRECTIVA",
        kilometraje: 151400,
        costo: 339000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-11-15T00:00:00Z"),
        tipo: "CORRECTIVA",
        kilometraje: 157400,
        costo: 480000,
        taller: "Taller Central Truck Rental"
      }
    ],
    ultima_mantencion: ISODate("2026-11-15T00:00:00Z"),
    creado_en: ISODate("2024-01-15T00:00:00Z")
  },
  {
    _id: "AHEW11",
    color: "Pardo",
    motor: "2.1",
    anio: 2026,
    tipo: {
      codigo: "D",
      nombre: "Trailer",
      capacidad_ton: 30
    },
    marca: {
      id: 80,
      nombre: "Kia"
    },
    tarifas: {
      valor_dia: 14500,
      garantia_dia: 130000,
      moneda: "CLP"
    },
    responsable: {
      run: 12888868,
      nombre: "JOSE PATRICIO PAEZ MACMILLAN"
    },
    estado: "ARRENDADO",
    kilometraje: 109200,
    mantenciones: [
      {
        fecha: ISODate("2026-01-20T00:00:00Z"),
        tipo: "PREVENTIVA",
        kilometraje: 97200,
        costo: 267000,
        taller: "Taller Central Truck Rental"
      },
      {
        fecha: ISODate("2026-09-10T00:00:00Z"),
        tipo: "CORRECTIVA",
        kilometraje: 103200,
        costo: 342000,
        taller: "Taller Central Truck Rental"
      }
    ],
    ultima_mantencion: ISODate("2026-09-10T00:00:00Z"),
    creado_en: ISODate("2024-01-15T00:00:00Z")
  }
];
const arriendos = [
  {
    _id: 1,
    cliente: {
      _id: 10639521,
      documento: "10.639.521-0",
      nombre: "MIGUEL ANGEL UVAL RIQUELME",
      categoria: "VIP / FRECUENTE"
    },
    camion: {
      _id: "AA1001",
      tipo: "Trailer",
      marca: "Toyota",
      valor_dia: 23000
    },
    fecha_inicio: ISODate("2025-03-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-03-07T00:00:00Z"),
    dias: 4,
    dias_solicitados: 1,
    estado: "FINALIZADO",
    costo: {
      base: 92000,
      descuento_pct: 0.15,
      descuento: 13800,
      total: 78200,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-03-07T12:00:00Z"),
        monto: 78200,
        medio: "TARJETA",
        referencia: "PAG-00001"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-03-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 78200
      },
      {
        fecha: ISODate("2025-03-07T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 78200
      }
    ],
    observaciones: ""
  },
  {
    _id: 2,
    cliente: {
      _id: 11657132,
      documento: "11.657.132-8",
      nombre: "RONNY ABEL ACUÑA BARRERA",
      categoria: "VIP / FRECUENTE"
    },
    camion: {
      _id: "AA1001",
      tipo: "Trailer",
      marca: "Toyota",
      valor_dia: 23000
    },
    fecha_inicio: ISODate("2025-03-05T00:00:00Z"),
    fecha_devolucion: ISODate("2025-03-10T00:00:00Z"),
    dias: 5,
    dias_solicitados: 5,
    estado: "FINALIZADO",
    costo: {
      base: 115000,
      descuento_pct: 0.15,
      descuento: 17250,
      total: 97750,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-03-10T12:00:00Z"),
        monto: 97750,
        medio: "EFECTIVO",
        referencia: "PAG-00002"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-03-05T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 97750
      },
      {
        fecha: ISODate("2025-03-10T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 97750
      }
    ],
    observaciones: ""
  },
  {
    _id: 3,
    cliente: {
      _id: 11657132,
      documento: "11.657.132-8",
      nombre: "RONNY ABEL ACUÑA BARRERA",
      categoria: "VIP / FRECUENTE"
    },
    camion: {
      _id: "AA1001",
      tipo: "Trailer",
      marca: "Toyota",
      valor_dia: 23000
    },
    fecha_inicio: ISODate("2025-03-13T00:00:00Z"),
    fecha_devolucion: ISODate("2025-03-23T00:00:00Z"),
    dias: 10,
    dias_solicitados: 8,
    estado: "FINALIZADO",
    costo: {
      base: 230000,
      descuento_pct: 0.15,
      descuento: 34500,
      total: 195500,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-03-23T12:00:00Z"),
        monto: 195500,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00003"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-03-13T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 195500
      },
      {
        fecha: ISODate("2025-03-23T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 195500
      }
    ],
    observaciones: ""
  },
  {
    _id: 4,
    cliente: {
      _id: 10639521,
      documento: "10.639.521-0",
      nombre: "MIGUEL ANGEL UVAL RIQUELME",
      categoria: "VIP / FRECUENTE"
    },
    camion: {
      _id: "BT1002",
      tipo: "Frigorífico",
      marca: "WMW",
      valor_dia: 24000
    },
    fecha_inicio: ISODate("2025-03-23T00:00:00Z"),
    fecha_devolucion: ISODate("2025-04-30T00:00:00Z"),
    dias: 38,
    dias_solicitados: 7,
    estado: "FINALIZADO",
    costo: {
      base: 912000,
      descuento_pct: 0.15,
      descuento: 136800,
      total: 775200,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-04-30T11:00:00Z"),
        monto: 310080,
        medio: "TARJETA",
        referencia: "PAG-00004-A"
      },
      {
        fecha: ISODate("2025-04-30T16:00:00Z"),
        monto: 465120,
        medio: "EFECTIVO",
        referencia: "PAG-00004-B"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-03-23T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 775200
      },
      {
        fecha: ISODate("2025-04-30T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 775200
      }
    ],
    observaciones: ""
  },
  {
    _id: 5,
    cliente: {
      _id: 10238830,
      documento: "10.238.830-3",
      nombre: "JUAN MIGUEL SOTO ARMAZAN",
      categoria: "REGULAR"
    },
    camion: {
      _id: "BC1002",
      tipo: "Frigorífico",
      marca: "Toyota",
      valor_dia: 24000
    },
    fecha_inicio: ISODate("2025-03-25T00:00:00Z"),
    fecha_devolucion: ISODate("2025-04-05T00:00:00Z"),
    dias: 11,
    dias_solicitados: 11,
    estado: "FINALIZADO",
    costo: {
      base: 264000,
      descuento_pct: 0.05,
      descuento: 13200,
      total: 250800,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-04-05T12:00:00Z"),
        monto: 250800,
        medio: "EFECTIVO",
        referencia: "PAG-00005"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-03-25T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 250800
      },
      {
        fecha: ISODate("2025-04-05T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 250800
      }
    ],
    observaciones: ""
  },
  {
    _id: 6,
    cliente: {
      _id: 12777063,
      documento: "12.777.063-4",
      nombre: "PABLO VILLENA CAVERO",
      categoria: "REGULAR"
    },
    camion: {
      _id: "BE1002",
      tipo: "Frigorífico",
      marca: "Lada",
      valor_dia: 24000
    },
    fecha_inicio: ISODate("2025-04-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-04-04T00:00:00Z"),
    dias: 1,
    dias_solicitados: 1,
    estado: "FINALIZADO",
    costo: {
      base: 24000,
      descuento_pct: 0.05,
      descuento: 1200,
      total: 22800,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-04-04T12:00:00Z"),
        monto: 22800,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00006"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-04-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 22800
      },
      {
        fecha: ISODate("2025-04-04T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 22800
      }
    ],
    observaciones: ""
  },
  {
    _id: 7,
    cliente: {
      _id: 12467572,
      documento: "12.467.572-5",
      nombre: "MIGUEL ARTURO RIQUELME BRIGNARDELLO",
      categoria: "REGULAR"
    },
    camion: {
      _id: "TY1003",
      tipo: "Tradicional 6 Toneladas",
      marca: "Lada",
      valor_dia: 35000
    },
    fecha_inicio: ISODate("2025-04-08T00:00:00Z"),
    fecha_devolucion: ISODate("2025-04-18T00:00:00Z"),
    dias: 10,
    dias_solicitados: 3,
    estado: "FINALIZADO",
    costo: {
      base: 350000,
      descuento_pct: 0.05,
      descuento: 17500,
      total: 332500,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-04-18T12:00:00Z"),
        monto: 332500,
        medio: "TARJETA",
        referencia: "PAG-00007"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-04-08T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 332500
      },
      {
        fecha: ISODate("2025-04-18T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 332500
      }
    ],
    observaciones: ""
  },
  {
    _id: 8,
    cliente: {
      _id: 12866487,
      documento: "12.866.487-6",
      nombre: "LORENA ANDREA STOLLER VARGAS",
      categoria: "REGULAR"
    },
    camion: {
      _id: "AHEW11",
      tipo: "Trailer",
      marca: "Kia",
      valor_dia: 14500
    },
    fecha_inicio: ISODate("2025-04-13T00:00:00Z"),
    fecha_devolucion: ISODate("2025-04-17T00:00:00Z"),
    dias: 4,
    dias_solicitados: 4,
    estado: "FINALIZADO",
    costo: {
      base: 58000,
      descuento_pct: 0.05,
      descuento: 2900,
      total: 55100,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-04-17T11:00:00Z"),
        monto: 22040,
        medio: "EFECTIVO",
        referencia: "PAG-00008-A"
      },
      {
        fecha: ISODate("2025-04-17T16:00:00Z"),
        monto: 33060,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00008-B"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-04-13T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 55100
      },
      {
        fecha: ISODate("2025-04-17T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 55100
      }
    ],
    observaciones: ""
  },
  {
    _id: 9,
    cliente: {
      _id: 11657132,
      documento: "11.657.132-8",
      nombre: "RONNY ABEL ACUÑA BARRERA",
      categoria: "VIP / FRECUENTE"
    },
    camion: {
      _id: "TY1003",
      tipo: "Tradicional 6 Toneladas",
      marca: "Lada",
      valor_dia: 35000
    },
    fecha_inicio: ISODate("2025-04-24T00:00:00Z"),
    fecha_devolucion: ISODate("2025-05-14T00:00:00Z"),
    dias: 20,
    dias_solicitados: 9,
    estado: "FINALIZADO",
    costo: {
      base: 700000,
      descuento_pct: 0.15,
      descuento: 105000,
      total: 595000,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-05-14T12:00:00Z"),
        monto: 595000,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00009"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-04-24T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 595000
      },
      {
        fecha: ISODate("2025-05-14T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 595000
      }
    ],
    observaciones: ""
  },
  {
    _id: 10,
    cliente: {
      _id: 12487147,
      documento: "12.487.147-9",
      nombre: "JUAN ANDRES MARIN ARAVENA",
      categoria: "REGULAR"
    },
    camion: {
      _id: "BC1002",
      tipo: "Frigorífico",
      marca: "Toyota",
      valor_dia: 24000
    },
    fecha_inicio: ISODate("2025-05-18T00:00:00Z"),
    fecha_devolucion: ISODate("2025-05-20T00:00:00Z"),
    dias: 2,
    dias_solicitados: 2,
    estado: "FINALIZADO",
    costo: {
      base: 48000,
      descuento_pct: 0.05,
      descuento: 2400,
      total: 45600,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-05-20T12:00:00Z"),
        monto: 45600,
        medio: "TARJETA",
        referencia: "PAG-00010"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-05-18T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 45600
      },
      {
        fecha: ISODate("2025-05-20T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 45600
      }
    ],
    observaciones: ""
  },
  {
    _id: 11,
    cliente: {
      _id: 12487147,
      documento: "12.487.147-9",
      nombre: "JUAN ANDRES MARIN ARAVENA",
      categoria: "REGULAR"
    },
    camion: {
      _id: "TY1003",
      tipo: "Tradicional 6 Toneladas",
      marca: "Lada",
      valor_dia: 35000
    },
    fecha_inicio: ISODate("2025-05-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-05-13T00:00:00Z"),
    dias: 10,
    dias_solicitados: 8,
    estado: "FINALIZADO",
    costo: {
      base: 350000,
      descuento_pct: 0.05,
      descuento: 17500,
      total: 332500,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-05-13T12:00:00Z"),
        monto: 332500,
        medio: "EFECTIVO",
        referencia: "PAG-00011"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-05-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 332500
      },
      {
        fecha: ISODate("2025-05-13T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 332500
      }
    ],
    observaciones: ""
  },
  {
    _id: 12,
    cliente: {
      _id: 12817700,
      documento: "12.817.700-K",
      nombre: "CLAUDIA VARGAS GARAY",
      categoria: "REGULAR"
    },
    camion: {
      _id: "BE1002",
      tipo: "Frigorífico",
      marca: "Lada",
      valor_dia: 24000
    },
    fecha_inicio: ISODate("2025-05-11T00:00:00Z"),
    fecha_devolucion: ISODate("2025-05-22T00:00:00Z"),
    dias: 11,
    dias_solicitados: 11,
    estado: "FINALIZADO",
    costo: {
      base: 264000,
      descuento_pct: 0.05,
      descuento: 13200,
      total: 250800,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-05-22T11:00:00Z"),
        monto: 100320,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00012-A"
      },
      {
        fecha: ISODate("2025-05-22T16:00:00Z"),
        monto: 150480,
        medio: "TARJETA",
        referencia: "PAG-00012-B"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-05-11T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 250800
      },
      {
        fecha: ISODate("2025-05-22T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 250800
      }
    ],
    observaciones: ""
  },
  {
    _id: 13,
    cliente: {
      _id: 9499044,
      documento: "9.499.044-5",
      nombre: "CLAUDIO ROBERTO ROJAS ACHA",
      categoria: "REGULAR"
    },
    camion: {
      _id: "FG1001",
      tipo: "Tradicional 6 Toneladas",
      marca: "Kia",
      valor_dia: 23000
    },
    fecha_inicio: ISODate("2025-06-17T00:00:00Z"),
    fecha_devolucion: ISODate("2025-06-18T00:00:00Z"),
    dias: 1,
    dias_solicitados: 1,
    estado: "FINALIZADO",
    costo: {
      base: 23000,
      descuento_pct: 0.05,
      descuento: 1150,
      total: 21850,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-06-18T12:00:00Z"),
        monto: 21850,
        medio: "TARJETA",
        referencia: "PAG-00013"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-06-17T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 21850
      },
      {
        fecha: ISODate("2025-06-18T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 21850
      }
    ],
    observaciones: ""
  },
  {
    _id: 14,
    cliente: {
      _id: 11996940,
      documento: "11.996.940-6",
      nombre: "JUAN ANTONIO ORELLANA SAAVEDRA",
      categoria: "REGULAR"
    },
    camion: {
      _id: "WE1002",
      tipo: "Frigorífico",
      marca: "Kia",
      valor_dia: 24000
    },
    fecha_inicio: ISODate("2025-06-07T00:00:00Z"),
    fecha_devolucion: ISODate("2025-06-09T00:00:00Z"),
    dias: 2,
    dias_solicitados: 2,
    estado: "FINALIZADO",
    costo: {
      base: 48000,
      descuento_pct: 0.05,
      descuento: 2400,
      total: 45600,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-06-09T12:00:00Z"),
        monto: 45600,
        medio: "EFECTIVO",
        referencia: "PAG-00014"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-06-07T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 45600
      },
      {
        fecha: ISODate("2025-06-09T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 45600
      }
    ],
    observaciones: ""
  },
  {
    _id: 15,
    cliente: {
      _id: 14558221,
      documento: "14.558.221-7",
      nombre: "ALAN MAURICIO PASTEN JORQUERA",
      categoria: "REGULAR"
    },
    camion: {
      _id: "VR1003",
      tipo: "Tradicional 6 Toneladas",
      marca: "Mercedes Benz",
      valor_dia: 35000
    },
    fecha_inicio: ISODate("2025-06-13T00:00:00Z"),
    fecha_devolucion: ISODate("2025-06-16T00:00:00Z"),
    dias: 3,
    dias_solicitados: 3,
    estado: "FINALIZADO",
    costo: {
      base: 105000,
      descuento_pct: 0.05,
      descuento: 5250,
      total: 99750,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-06-16T12:00:00Z"),
        monto: 99750,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00015"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-06-13T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 99750
      },
      {
        fecha: ISODate("2025-06-16T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 99750
      }
    ],
    observaciones: ""
  },
  {
    _id: 16,
    cliente: {
      _id: 12459100,
      documento: "12.459.100-8",
      nombre: "SERGIO POBLETE FUENTES",
      categoria: "REGULAR"
    },
    camion: {
      _id: "VR1003",
      tipo: "Tradicional 6 Toneladas",
      marca: "Mercedes Benz",
      valor_dia: 35000
    },
    fecha_inicio: ISODate("2025-06-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-06-07T00:00:00Z"),
    dias: 4,
    dias_solicitados: 4,
    estado: "FINALIZADO",
    costo: {
      base: 140000,
      descuento_pct: 0.05,
      descuento: 7000,
      total: 133000,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-06-07T11:00:00Z"),
        monto: 53200,
        medio: "TARJETA",
        referencia: "PAG-00016-A"
      },
      {
        fecha: ISODate("2025-06-07T16:00:00Z"),
        monto: 79800,
        medio: "EFECTIVO",
        referencia: "PAG-00016-B"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-06-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 133000
      },
      {
        fecha: ISODate("2025-06-07T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 133000
      }
    ],
    observaciones: ""
  },
  {
    _id: 17,
    cliente: {
      _id: 8716085,
      documento: "8.716.085-9",
      nombre: "VICTOR HUGO HORMAZABAL SAGREDO",
      categoria: "REGULAR"
    },
    camion: {
      _id: "WE1002",
      tipo: "Frigorífico",
      marca: "Kia",
      valor_dia: 24000
    },
    fecha_inicio: ISODate("2025-06-08T00:00:00Z"),
    fecha_devolucion: ISODate("2025-06-13T00:00:00Z"),
    dias: 5,
    dias_solicitados: 5,
    estado: "FINALIZADO",
    costo: {
      base: 120000,
      descuento_pct: 0.05,
      descuento: 6000,
      total: 114000,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-06-13T12:00:00Z"),
        monto: 114000,
        medio: "EFECTIVO",
        referencia: "PAG-00017"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-06-08T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 114000
      },
      {
        fecha: ISODate("2025-06-13T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 114000
      }
    ],
    observaciones: ""
  },
  {
    _id: 18,
    cliente: {
      _id: 12503185,
      documento: "12.503.185-0",
      nombre: "JEAN PAUL SILVA GONZALEZ",
      categoria: "REGULAR"
    },
    camion: {
      _id: "AHEW11",
      tipo: "Trailer",
      marca: "Kia",
      valor_dia: 14500
    },
    fecha_inicio: ISODate("2025-07-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-07-09T00:00:00Z"),
    dias: 6,
    dias_solicitados: 6,
    estado: "FINALIZADO",
    costo: {
      base: 87000,
      descuento_pct: 0.05,
      descuento: 4350,
      total: 82650,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-07-09T12:00:00Z"),
        monto: 82650,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00018"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-07-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 82650
      },
      {
        fecha: ISODate("2025-07-09T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 82650
      }
    ],
    observaciones: ""
  },
  {
    _id: 19,
    cliente: {
      _id: 12503185,
      documento: "12.503.185-0",
      nombre: "JEAN PAUL SILVA GONZALEZ",
      categoria: "REGULAR"
    },
    camion: {
      _id: "FG1001",
      tipo: "Tradicional 6 Toneladas",
      marca: "Kia",
      valor_dia: 23000
    },
    fecha_inicio: ISODate("2025-07-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-07-10T00:00:00Z"),
    dias: 7,
    dias_solicitados: 7,
    estado: "FINALIZADO",
    costo: {
      base: 161000,
      descuento_pct: 0.05,
      descuento: 8050,
      total: 152950,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-07-10T12:00:00Z"),
        monto: 152950,
        medio: "TARJETA",
        referencia: "PAG-00019"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-07-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 152950
      },
      {
        fecha: ISODate("2025-07-10T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 152950
      }
    ],
    observaciones: ""
  },
  {
    _id: 20,
    cliente: {
      _id: 10586995,
      documento: "10.586.995-1",
      nombre: "JOSE LUIS MUÑOZ FERNANDEZ",
      categoria: "REGULAR"
    },
    camion: {
      _id: "BE1002",
      tipo: "Frigorífico",
      marca: "Lada",
      valor_dia: 24000
    },
    fecha_inicio: ISODate("2025-07-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-07-11T00:00:00Z"),
    dias: 8,
    dias_solicitados: 8,
    estado: "FINALIZADO",
    costo: {
      base: 192000,
      descuento_pct: 0.05,
      descuento: 9600,
      total: 182400,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-07-11T11:00:00Z"),
        monto: 72960,
        medio: "EFECTIVO",
        referencia: "PAG-00020-A"
      },
      {
        fecha: ISODate("2025-07-11T16:00:00Z"),
        monto: 109440,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00020-B"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-07-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 182400
      },
      {
        fecha: ISODate("2025-07-11T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 182400
      }
    ],
    observaciones: ""
  },
  {
    _id: 21,
    cliente: {
      _id: 11949670,
      documento: "11.949.670-2",
      nombre: "CLAUDIO CONTRERAS MIRANDA",
      categoria: "REGULAR"
    },
    camion: {
      _id: "WE1002",
      tipo: "Frigorífico",
      marca: "Kia",
      valor_dia: 24000
    },
    fecha_inicio: ISODate("2025-07-01T00:00:00Z"),
    fecha_devolucion: ISODate("2025-07-13T00:00:00Z"),
    dias: 12,
    dias_solicitados: 9,
    estado: "FINALIZADO",
    costo: {
      base: 288000,
      descuento_pct: 0.05,
      descuento: 14400,
      total: 273600,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-07-13T12:00:00Z"),
        monto: 273600,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00021"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-07-01T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 273600
      },
      {
        fecha: ISODate("2025-07-13T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 273600
      }
    ],
    observaciones: ""
  },
  {
    _id: 22,
    cliente: {
      _id: 9771046,
      documento: "9.771.046-3",
      nombre: "LUIS ALFREDO ZAMORANO ELIZONDO",
      categoria: "REGULAR"
    },
    camion: {
      _id: "TY1003",
      tipo: "Tradicional 6 Toneladas",
      marca: "Lada",
      valor_dia: 35000
    },
    fecha_inicio: ISODate("2025-08-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-08-13T00:00:00Z"),
    dias: 10,
    dias_solicitados: 3,
    estado: "FINALIZADO",
    costo: {
      base: 350000,
      descuento_pct: 0.05,
      descuento: 17500,
      total: 332500,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-08-13T12:00:00Z"),
        monto: 332500,
        medio: "TARJETA",
        referencia: "PAG-00022"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-08-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 332500
      },
      {
        fecha: ISODate("2025-08-13T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 332500
      }
    ],
    observaciones: ""
  },
  {
    _id: 23,
    cliente: {
      _id: 12095272,
      documento: "12.095.272-4",
      nombre: "DAMASO ROJAS RODRIGUEZ",
      categoria: "REGULAR"
    },
    camion: {
      _id: "TY1003",
      tipo: "Tradicional 6 Toneladas",
      marca: "Lada",
      valor_dia: 35000
    },
    fecha_inicio: ISODate("2025-08-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-08-08T00:00:00Z"),
    dias: 5,
    dias_solicitados: 5,
    estado: "FINALIZADO",
    costo: {
      base: 175000,
      descuento_pct: 0.05,
      descuento: 8750,
      total: 166250,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-08-08T12:00:00Z"),
        monto: 166250,
        medio: "EFECTIVO",
        referencia: "PAG-00023"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-08-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 166250
      },
      {
        fecha: ISODate("2025-08-08T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 166250
      }
    ],
    observaciones: ""
  },
  {
    _id: 24,
    cliente: {
      _id: 14632410,
      documento: "14.632.410-5",
      nombre: "MONICA DEL CARMEN VILLANUEVA YEPES",
      categoria: "REGULAR"
    },
    camion: {
      _id: "AHEW11",
      tipo: "Trailer",
      marca: "Kia",
      valor_dia: 14500
    },
    fecha_inicio: ISODate("2025-08-13T00:00:00Z"),
    fecha_devolucion: ISODate("2025-08-20T00:00:00Z"),
    dias: 7,
    dias_solicitados: 7,
    estado: "FINALIZADO",
    costo: {
      base: 101500,
      descuento_pct: 0.05,
      descuento: 5075,
      total: 96425,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-08-20T11:00:00Z"),
        monto: 38570,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00024-A"
      },
      {
        fecha: ISODate("2025-08-20T16:00:00Z"),
        monto: 57855,
        medio: "TARJETA",
        referencia: "PAG-00024-B"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-08-13T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 96425
      },
      {
        fecha: ISODate("2025-08-20T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 96425
      }
    ],
    observaciones: ""
  },
  {
    _id: 25,
    cliente: {
      _id: 15353262,
      documento: "15.353.262-K",
      nombre: "LUIS BARRIOS HIDALGO",
      categoria: "OCASIONAL / NUEVO"
    },
    camion: {
      _id: "WE1002",
      tipo: "Frigorífico",
      marca: "Kia",
      valor_dia: 24000
    },
    fecha_inicio: ISODate("2025-09-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-09-11T00:00:00Z"),
    dias: 8,
    dias_solicitados: 8,
    estado: "FINALIZADO",
    costo: {
      base: 192000,
      descuento_pct: 0.0,
      descuento: 0,
      total: 192000,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-09-11T12:00:00Z"),
        monto: 192000,
        medio: "TARJETA",
        referencia: "PAG-00025"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-09-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 192000
      },
      {
        fecha: ISODate("2025-09-11T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 192000
      }
    ],
    observaciones: ""
  },
  {
    _id: 26,
    cliente: {
      _id: 12998853,
      documento: "12.998.853-5",
      nombre: "CRISTIAN TRINKE TRINKE",
      categoria: "REGULAR"
    },
    camion: {
      _id: "WE1002",
      tipo: "Frigorífico",
      marca: "Kia",
      valor_dia: 24000
    },
    fecha_inicio: ISODate("2025-09-13T00:00:00Z"),
    fecha_devolucion: ISODate("2025-09-24T00:00:00Z"),
    dias: 11,
    dias_solicitados: 11,
    estado: "FINALIZADO",
    costo: {
      base: 264000,
      descuento_pct: 0.05,
      descuento: 13200,
      total: 250800,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-09-24T12:00:00Z"),
        monto: 250800,
        medio: "EFECTIVO",
        referencia: "PAG-00026"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-09-13T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 250800
      },
      {
        fecha: ISODate("2025-09-24T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 250800
      }
    ],
    observaciones: ""
  },
  {
    _id: 27,
    cliente: {
      _id: 12831482,
      documento: "12.831.482-2",
      nombre: "PATRICIO ALONSO ORELLANA GARRIDO",
      categoria: "OCASIONAL / NUEVO"
    },
    camion: {
      _id: "FG1001",
      tipo: "Tradicional 6 Toneladas",
      marca: "Kia",
      valor_dia: 23000
    },
    fecha_inicio: ISODate("2025-09-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-09-16T00:00:00Z"),
    dias: 13,
    dias_solicitados: 13,
    estado: "FINALIZADO",
    costo: {
      base: 299000,
      descuento_pct: 0.0,
      descuento: 0,
      total: 299000,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-09-16T12:00:00Z"),
        monto: 299000,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00027"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-09-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 299000
      },
      {
        fecha: ISODate("2025-09-16T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 299000
      }
    ],
    observaciones: ""
  },
  {
    _id: 28,
    cliente: {
      _id: 12186256,
      documento: "12.186.256-3",
      nombre: "MANUEL FUENTES MORENO",
      categoria: "OCASIONAL / NUEVO"
    },
    camion: {
      _id: "TY1003",
      tipo: "Tradicional 6 Toneladas",
      marca: "Lada",
      valor_dia: 35000
    },
    fecha_inicio: ISODate("2025-09-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-09-14T00:00:00Z"),
    dias: 11,
    dias_solicitados: 11,
    estado: "FINALIZADO",
    costo: {
      base: 385000,
      descuento_pct: 0.0,
      descuento: 0,
      total: 385000,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-09-14T11:00:00Z"),
        monto: 154000,
        medio: "TARJETA",
        referencia: "PAG-00028-A"
      },
      {
        fecha: ISODate("2025-09-14T16:00:00Z"),
        monto: 231000,
        medio: "EFECTIVO",
        referencia: "PAG-00028-B"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-09-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 385000
      },
      {
        fecha: ISODate("2025-09-14T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 385000
      }
    ],
    observaciones: ""
  },
  {
    _id: 29,
    cliente: {
      _id: 11976208,
      documento: "11.976.208-4",
      nombre: "MARIA DE LOS ANGELES OPAZO AGUILERA",
      categoria: "OCASIONAL / NUEVO"
    },
    camion: {
      _id: "VR1003",
      tipo: "Tradicional 6 Toneladas",
      marca: "Mercedes Benz",
      valor_dia: 35000
    },
    fecha_inicio: ISODate("2025-09-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-09-04T00:00:00Z"),
    dias: 1,
    dias_solicitados: 1,
    estado: "FINALIZADO",
    costo: {
      base: 35000,
      descuento_pct: 0.0,
      descuento: 0,
      total: 35000,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-09-04T12:00:00Z"),
        monto: 35000,
        medio: "EFECTIVO",
        referencia: "PAG-00029"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-09-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 35000
      },
      {
        fecha: ISODate("2025-09-04T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 35000
      }
    ],
    observaciones: ""
  },
  {
    _id: 30,
    cliente: {
      _id: 12998853,
      documento: "12.998.853-5",
      nombre: "CRISTIAN TRINKE TRINKE",
      categoria: "REGULAR"
    },
    camion: {
      _id: "ASEZ11",
      tipo: "Camión 3/4",
      marca: "Toyota",
      valor_dia: 14500
    },
    fecha_inicio: ISODate("2025-09-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-09-08T00:00:00Z"),
    dias: 5,
    dias_solicitados: 2,
    estado: "FINALIZADO",
    costo: {
      base: 72500,
      descuento_pct: 0.05,
      descuento: 3625,
      total: 68875,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-09-08T12:00:00Z"),
        monto: 68875,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00030"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-09-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 68875
      },
      {
        fecha: ISODate("2025-09-08T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 68875
      }
    ],
    observaciones: ""
  },
  {
    _id: 31,
    cliente: {
      _id: 12947165,
      documento: "12.947.165-6",
      nombre: "ROSA AMELIA HISI DIAZ",
      categoria: "OCASIONAL / NUEVO"
    },
    camion: {
      _id: "AZ1001",
      tipo: "Tradicional 6 Toneladas",
      marca: "Citroen",
      valor_dia: 23000
    },
    fecha_inicio: ISODate("2025-09-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-09-08T00:00:00Z"),
    dias: 5,
    dias_solicitados: 2,
    estado: "FINALIZADO",
    costo: {
      base: 115000,
      descuento_pct: 0.0,
      descuento: 0,
      total: 115000,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-09-08T12:00:00Z"),
        monto: 115000,
        medio: "TARJETA",
        referencia: "PAG-00031"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-09-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 115000
      },
      {
        fecha: ISODate("2025-09-08T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 115000
      }
    ],
    observaciones: ""
  },
  {
    _id: 32,
    cliente: {
      _id: 13043565,
      documento: "13.043.565-7",
      nombre: "WILLIBALDO ANTONIO AGUILERA ROMAN",
      categoria: "OCASIONAL / NUEVO"
    },
    camion: {
      _id: "TY1003",
      tipo: "Tradicional 6 Toneladas",
      marca: "Lada",
      valor_dia: 35000
    },
    fecha_inicio: ISODate("2025-09-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-09-06T00:00:00Z"),
    dias: 3,
    dias_solicitados: 3,
    estado: "FINALIZADO",
    costo: {
      base: 105000,
      descuento_pct: 0.0,
      descuento: 0,
      total: 105000,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-09-06T11:00:00Z"),
        monto: 42000,
        medio: "EFECTIVO",
        referencia: "PAG-00032-A"
      },
      {
        fecha: ISODate("2025-09-06T16:00:00Z"),
        monto: 63000,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00032-B"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-09-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 105000
      },
      {
        fecha: ISODate("2025-09-06T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 105000
      }
    ],
    observaciones: ""
  },
  {
    _id: 33,
    cliente: {
      _id: 13072743,
      documento: "13.072.743-8",
      nombre: "JAIME MAURICIO ORELLANA SERQUEIRA",
      categoria: "OCASIONAL / NUEVO"
    },
    camion: {
      _id: "TY1003",
      tipo: "Tradicional 6 Toneladas",
      marca: "Lada",
      valor_dia: 35000
    },
    fecha_inicio: ISODate("2025-09-11T00:00:00Z"),
    fecha_devolucion: ISODate("2025-09-14T00:00:00Z"),
    dias: 3,
    dias_solicitados: 3,
    estado: "FINALIZADO",
    costo: {
      base: 105000,
      descuento_pct: 0.0,
      descuento: 0,
      total: 105000,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-09-14T12:00:00Z"),
        monto: 105000,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00033"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-09-11T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 105000
      },
      {
        fecha: ISODate("2025-09-14T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 105000
      }
    ],
    observaciones: ""
  },
  {
    _id: 34,
    cliente: {
      _id: 12468646,
      documento: "12.468.646-K",
      nombre: "MANUEL EDUARDO ALVAREZ MUÑOZ",
      categoria: "OCASIONAL / NUEVO"
    },
    camion: {
      _id: "VR1003",
      tipo: "Tradicional 6 Toneladas",
      marca: "Mercedes Benz",
      valor_dia: 35000
    },
    fecha_inicio: ISODate("2025-09-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-09-06T00:00:00Z"),
    dias: 3,
    dias_solicitados: 3,
    estado: "FINALIZADO",
    costo: {
      base: 105000,
      descuento_pct: 0.0,
      descuento: 0,
      total: 105000,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-09-06T12:00:00Z"),
        monto: 105000,
        medio: "TARJETA",
        referencia: "PAG-00034"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-09-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 105000
      },
      {
        fecha: ISODate("2025-09-06T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 105000
      }
    ],
    observaciones: ""
  },
  {
    _id: 35,
    cliente: {
      _id: 12656375,
      documento: "12.656.375-5",
      nombre: "DAVID JESUS SALDIAS ROJAS",
      categoria: "OCASIONAL / NUEVO"
    },
    camion: {
      _id: "BE1002",
      tipo: "Frigorífico",
      marca: "Lada",
      valor_dia: 24000
    },
    fecha_inicio: ISODate("2025-09-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-09-09T00:00:00Z"),
    dias: 6,
    dias_solicitados: 5,
    estado: "FINALIZADO",
    costo: {
      base: 144000,
      descuento_pct: 0.0,
      descuento: 0,
      total: 144000,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-09-09T12:00:00Z"),
        monto: 144000,
        medio: "EFECTIVO",
        referencia: "PAG-00035"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-09-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 144000
      },
      {
        fecha: ISODate("2025-09-09T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 144000
      }
    ],
    observaciones: ""
  },
  {
    _id: 36,
    cliente: {
      _id: 11635470,
      documento: "11.635.470-6",
      nombre: "JOEL RAMIREZ GUTIERREZ",
      categoria: "OCASIONAL / NUEVO"
    },
    camion: {
      _id: "AZ1001",
      tipo: "Tradicional 6 Toneladas",
      marca: "Citroen",
      valor_dia: 23000
    },
    fecha_inicio: ISODate("2025-09-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-09-08T00:00:00Z"),
    dias: 5,
    dias_solicitados: 5,
    estado: "FINALIZADO",
    costo: {
      base: 115000,
      descuento_pct: 0.0,
      descuento: 0,
      total: 115000,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-09-08T11:00:00Z"),
        monto: 46000,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00036-A"
      },
      {
        fecha: ISODate("2025-09-08T16:00:00Z"),
        monto: 69000,
        medio: "TARJETA",
        referencia: "PAG-00036-B"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-09-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 115000
      },
      {
        fecha: ISODate("2025-09-08T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 115000
      }
    ],
    observaciones: ""
  },
  {
    _id: 37,
    cliente: {
      _id: 14415848,
      documento: "14.415.848-7",
      nombre: "MIGUEL ROBERTO MACHUCA ADONIS",
      categoria: "OCASIONAL / NUEVO"
    },
    camion: {
      _id: "TY1003",
      tipo: "Tradicional 6 Toneladas",
      marca: "Lada",
      valor_dia: 35000
    },
    fecha_inicio: ISODate("2025-03-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-03-09T00:00:00Z"),
    dias: 6,
    dias_solicitados: 6,
    estado: "FINALIZADO",
    costo: {
      base: 210000,
      descuento_pct: 0.0,
      descuento: 0,
      total: 210000,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-03-09T12:00:00Z"),
        monto: 210000,
        medio: "TARJETA",
        referencia: "PAG-00037"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-03-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 210000
      },
      {
        fecha: ISODate("2025-03-09T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 210000
      }
    ],
    observaciones: ""
  },
  {
    _id: 38,
    cliente: {
      _id: 12241168,
      documento: "12.241.168-8",
      nombre: "RODRIGO RAMIREZ GUTIERREZ",
      categoria: "OCASIONAL / NUEVO"
    },
    camion: {
      _id: "ASEZ11",
      tipo: "Camión 3/4",
      marca: "Toyota",
      valor_dia: 14500
    },
    fecha_inicio: ISODate("2025-03-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-03-09T00:00:00Z"),
    dias: 6,
    dias_solicitados: 6,
    estado: "FINALIZADO",
    costo: {
      base: 87000,
      descuento_pct: 0.0,
      descuento: 0,
      total: 87000,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-03-09T12:00:00Z"),
        monto: 87000,
        medio: "EFECTIVO",
        referencia: "PAG-00038"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-03-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 87000
      },
      {
        fecha: ISODate("2025-03-09T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 87000
      }
    ],
    observaciones: ""
  },
  {
    _id: 39,
    cliente: {
      _id: 9798044,
      documento: "9.798.044-9",
      nombre: "JUAN ANTONIO MALTRAIN CORTES",
      categoria: "REGULAR"
    },
    camion: {
      _id: "AHEW11",
      tipo: "Trailer",
      marca: "Kia",
      valor_dia: 14500
    },
    fecha_inicio: ISODate("2025-03-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-03-19T00:00:00Z"),
    dias: 16,
    dias_solicitados: 6,
    estado: "FINALIZADO",
    costo: {
      base: 232000,
      descuento_pct: 0.05,
      descuento: 11600,
      total: 220400,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-03-19T12:00:00Z"),
        monto: 220400,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00039"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-03-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 220400
      },
      {
        fecha: ISODate("2025-03-19T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 220400
      }
    ],
    observaciones: ""
  },
  {
    _id: 40,
    cliente: {
      _id: 12832359,
      documento: "12.832.359-0",
      nombre: "CARLOS ANTONIO SALAS TORO",
      categoria: "REGULAR"
    },
    camion: {
      _id: "BE1002",
      tipo: "Frigorífico",
      marca: "Lada",
      valor_dia: 24000
    },
    fecha_inicio: ISODate("2025-03-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-03-10T00:00:00Z"),
    dias: 7,
    dias_solicitados: 7,
    estado: "FINALIZADO",
    costo: {
      base: 168000,
      descuento_pct: 0.05,
      descuento: 8400,
      total: 159600,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-03-10T11:00:00Z"),
        monto: 63840,
        medio: "TARJETA",
        referencia: "PAG-00040-A"
      },
      {
        fecha: ISODate("2025-03-10T16:00:00Z"),
        monto: 95760,
        medio: "EFECTIVO",
        referencia: "PAG-00040-B"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-03-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 159600
      },
      {
        fecha: ISODate("2025-03-10T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 159600
      }
    ],
    observaciones: ""
  },
  {
    _id: 41,
    cliente: {
      _id: 12302426,
      documento: "12.302.426-1",
      nombre: "ALEX ALVARADO ARAUNA",
      categoria: "REGULAR"
    },
    camion: {
      _id: "TY1003",
      tipo: "Tradicional 6 Toneladas",
      marca: "Lada",
      valor_dia: 35000
    },
    fecha_inicio: ISODate("2025-03-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-03-13T00:00:00Z"),
    dias: 10,
    dias_solicitados: 7,
    estado: "FINALIZADO",
    costo: {
      base: 350000,
      descuento_pct: 0.05,
      descuento: 17500,
      total: 332500,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-03-13T12:00:00Z"),
        monto: 332500,
        medio: "EFECTIVO",
        referencia: "PAG-00041"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-03-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 332500
      },
      {
        fecha: ISODate("2025-03-13T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 332500
      }
    ],
    observaciones: ""
  },
  {
    _id: 42,
    cliente: {
      _id: 12467533,
      documento: "12.467.533-3",
      nombre: "JUAN BAUTISTA HERNANDEZ DIAZ",
      categoria: "REGULAR"
    },
    camion: {
      _id: "TY1003",
      tipo: "Tradicional 6 Toneladas",
      marca: "Lada",
      valor_dia: 35000
    },
    fecha_inicio: ISODate("2025-03-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-03-23T00:00:00Z"),
    dias: 20,
    dias_solicitados: 7,
    estado: "FINALIZADO",
    costo: {
      base: 700000,
      descuento_pct: 0.05,
      descuento: 35000,
      total: 665000,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-03-23T12:00:00Z"),
        monto: 665000,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00042"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-03-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 665000
      },
      {
        fecha: ISODate("2025-03-23T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 665000
      }
    ],
    observaciones: ""
  },
  {
    _id: 43,
    cliente: {
      _id: 12470801,
      documento: "12.470.801-4",
      nombre: "JACQUELINE CAROLINA SANCHEZ RIVERA",
      categoria: "REGULAR"
    },
    camion: {
      _id: "ASEZ11",
      tipo: "Camión 3/4",
      marca: "Toyota",
      valor_dia: 14500
    },
    fecha_inicio: ISODate("2025-03-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-03-23T00:00:00Z"),
    dias: 20,
    dias_solicitados: 8,
    estado: "FINALIZADO",
    costo: {
      base: 290000,
      descuento_pct: 0.05,
      descuento: 14500,
      total: 275500,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-03-23T12:00:00Z"),
        monto: 275500,
        medio: "TARJETA",
        referencia: "PAG-00043"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-03-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 275500
      },
      {
        fecha: ISODate("2025-03-23T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 275500
      }
    ],
    observaciones: ""
  },
  {
    _id: 44,
    cliente: {
      _id: 13035746,
      documento: "13.035.746-5",
      nombre: "DANIEL MAURICIO LARA LECAROS",
      categoria: "REGULAR"
    },
    camion: {
      _id: "AQDD04",
      tipo: "Tradicional 6 Toneladas",
      marca: "Nissan",
      valor_dia: 37500
    },
    fecha_inicio: ISODate("2025-03-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-03-07T00:00:00Z"),
    dias: 4,
    dias_solicitados: 4,
    estado: "FINALIZADO",
    costo: {
      base: 150000,
      descuento_pct: 0.05,
      descuento: 7500,
      total: 142500,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-03-07T11:00:00Z"),
        monto: 57000,
        medio: "EFECTIVO",
        referencia: "PAG-00044-A"
      },
      {
        fecha: ISODate("2025-03-07T16:00:00Z"),
        monto: 85500,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00044-B"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-03-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 142500
      },
      {
        fecha: ISODate("2025-03-07T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 142500
      }
    ],
    observaciones: ""
  },
  {
    _id: 45,
    cliente: {
      _id: 13035746,
      documento: "13.035.746-5",
      nombre: "DANIEL MAURICIO LARA LECAROS",
      categoria: "REGULAR"
    },
    camion: {
      _id: "AHEW11",
      tipo: "Trailer",
      marca: "Kia",
      valor_dia: 14500
    },
    fecha_inicio: ISODate("2025-03-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-03-09T00:00:00Z"),
    dias: 6,
    dias_solicitados: 3,
    estado: "FINALIZADO",
    costo: {
      base: 87000,
      descuento_pct: 0.05,
      descuento: 4350,
      total: 82650,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-03-09T12:00:00Z"),
        monto: 82650,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00045"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-03-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 82650
      },
      {
        fecha: ISODate("2025-03-09T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 82650
      }
    ],
    observaciones: ""
  },
  {
    _id: 46,
    cliente: {
      _id: 12866998,
      documento: "12.866.998-K",
      nombre: "CRISTIAN ALEJANDRO AVILA RETAMALES",
      categoria: "REGULAR"
    },
    camion: {
      _id: "TY1003",
      tipo: "Tradicional 6 Toneladas",
      marca: "Lada",
      valor_dia: 35000
    },
    fecha_inicio: ISODate("2025-03-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-03-05T00:00:00Z"),
    dias: 2,
    dias_solicitados: 2,
    estado: "FINALIZADO",
    costo: {
      base: 70000,
      descuento_pct: 0.05,
      descuento: 3500,
      total: 66500,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-03-05T12:00:00Z"),
        monto: 66500,
        medio: "TARJETA",
        referencia: "PAG-00046"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-03-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 66500
      },
      {
        fecha: ISODate("2025-03-05T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 66500
      }
    ],
    observaciones: ""
  },
  {
    _id: 47,
    cliente: {
      _id: 11872936,
      documento: "11.872.936-0",
      nombre: "LUIS VIDAL OSSES",
      categoria: "REGULAR"
    },
    camion: {
      _id: "VR1003",
      tipo: "Tradicional 6 Toneladas",
      marca: "Mercedes Benz",
      valor_dia: 35000
    },
    fecha_inicio: ISODate("2025-03-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-03-04T00:00:00Z"),
    dias: 1,
    dias_solicitados: 1,
    estado: "FINALIZADO",
    costo: {
      base: 35000,
      descuento_pct: 0.05,
      descuento: 1750,
      total: 33250,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-03-04T12:00:00Z"),
        monto: 33250,
        medio: "EFECTIVO",
        referencia: "PAG-00047"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-03-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 33250
      },
      {
        fecha: ISODate("2025-03-04T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 33250
      }
    ],
    observaciones: ""
  },
  {
    _id: 48,
    cliente: {
      _id: 14526736,
      documento: "14.526.736-1",
      nombre: "ROSA EMILIA VALENZUELA MONTOYA",
      categoria: "REGULAR"
    },
    camion: {
      _id: "AZ1001",
      tipo: "Tradicional 6 Toneladas",
      marca: "Citroen",
      valor_dia: 23000
    },
    fecha_inicio: ISODate("2025-03-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-03-10T00:00:00Z"),
    dias: 7,
    dias_solicitados: 6,
    estado: "FINALIZADO",
    costo: {
      base: 161000,
      descuento_pct: 0.05,
      descuento: 8050,
      total: 152950,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-03-10T11:00:00Z"),
        monto: 61180,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00048-A"
      },
      {
        fecha: ISODate("2025-03-10T16:00:00Z"),
        monto: 91770,
        medio: "TARJETA",
        referencia: "PAG-00048-B"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-03-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 152950
      },
      {
        fecha: ISODate("2025-03-10T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 152950
      }
    ],
    observaciones: ""
  },
  {
    _id: 49,
    cliente: {
      _id: 9964101,
      documento: "9.964.101-2",
      nombre: "CARLOS RAUL MENESES RUBIO",
      categoria: "REGULAR"
    },
    camion: {
      _id: "AZ1001",
      tipo: "Tradicional 6 Toneladas",
      marca: "Citroen",
      valor_dia: 23000
    },
    fecha_inicio: ISODate("2025-03-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-03-08T00:00:00Z"),
    dias: 5,
    dias_solicitados: 5,
    estado: "FINALIZADO",
    costo: {
      base: 115000,
      descuento_pct: 0.05,
      descuento: 5750,
      total: 109250,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-03-08T12:00:00Z"),
        monto: 109250,
        medio: "TARJETA",
        referencia: "PAG-00049"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-03-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 109250
      },
      {
        fecha: ISODate("2025-03-08T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 109250
      }
    ],
    observaciones: ""
  },
  {
    _id: 50,
    cliente: {
      _id: 13072796,
      documento: "13.072.796-5",
      nombre: "WANDA ANDREA MEDINA CAMUS",
      categoria: "VIP / FRECUENTE"
    },
    camion: {
      _id: "VR1003",
      tipo: "Tradicional 6 Toneladas",
      marca: "Mercedes Benz",
      valor_dia: 35000
    },
    fecha_inicio: ISODate("2025-03-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-03-07T00:00:00Z"),
    dias: 4,
    dias_solicitados: 4,
    estado: "FINALIZADO",
    costo: {
      base: 140000,
      descuento_pct: 0.15,
      descuento: 21000,
      total: 119000,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-03-07T12:00:00Z"),
        monto: 119000,
        medio: "EFECTIVO",
        referencia: "PAG-00050"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-03-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 119000
      },
      {
        fecha: ISODate("2025-03-07T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 119000
      }
    ],
    observaciones: ""
  },
  {
    _id: 51,
    cliente: {
      _id: 13072796,
      documento: "13.072.796-5",
      nombre: "WANDA ANDREA MEDINA CAMUS",
      categoria: "VIP / FRECUENTE"
    },
    camion: {
      _id: "AQDD04",
      tipo: "Tradicional 6 Toneladas",
      marca: "Nissan",
      valor_dia: 37500
    },
    fecha_inicio: ISODate("2025-03-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-03-06T00:00:00Z"),
    dias: 3,
    dias_solicitados: 3,
    estado: "FINALIZADO",
    costo: {
      base: 112500,
      descuento_pct: 0.15,
      descuento: 16875,
      total: 95625,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-03-06T12:00:00Z"),
        monto: 95625,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00051"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-03-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 95625
      },
      {
        fecha: ISODate("2025-03-06T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 95625
      }
    ],
    observaciones: ""
  },
  {
    _id: 52,
    cliente: {
      _id: 13072796,
      documento: "13.072.796-5",
      nombre: "WANDA ANDREA MEDINA CAMUS",
      categoria: "VIP / FRECUENTE"
    },
    camion: {
      _id: "AQDD04",
      tipo: "Tradicional 6 Toneladas",
      marca: "Nissan",
      valor_dia: 37500
    },
    fecha_inicio: ISODate("2025-03-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-03-05T00:00:00Z"),
    dias: 2,
    dias_solicitados: 2,
    estado: "FINALIZADO",
    costo: {
      base: 75000,
      descuento_pct: 0.15,
      descuento: 11250,
      total: 63750,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-03-05T11:00:00Z"),
        monto: 25500,
        medio: "TARJETA",
        referencia: "PAG-00052-A"
      },
      {
        fecha: ISODate("2025-03-05T16:00:00Z"),
        monto: 38250,
        medio: "EFECTIVO",
        referencia: "PAG-00052-B"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-03-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 63750
      },
      {
        fecha: ISODate("2025-03-05T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 63750
      }
    ],
    observaciones: ""
  },
  {
    _id: 53,
    cliente: {
      _id: 12649650,
      documento: "12.649.650-6",
      nombre: "DIEGO ALBERTO CUADRA DISSI",
      categoria: "REGULAR"
    },
    camion: {
      _id: "AZ1001",
      tipo: "Tradicional 6 Toneladas",
      marca: "Citroen",
      valor_dia: 23000
    },
    fecha_inicio: ISODate("2025-03-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-03-04T00:00:00Z"),
    dias: 1,
    dias_solicitados: 1,
    estado: "FINALIZADO",
    costo: {
      base: 23000,
      descuento_pct: 0.05,
      descuento: 1150,
      total: 21850,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-03-04T12:00:00Z"),
        monto: 21850,
        medio: "EFECTIVO",
        referencia: "PAG-00053"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-03-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 21850
      },
      {
        fecha: ISODate("2025-03-04T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 21850
      }
    ],
    observaciones: ""
  },
  {
    _id: 54,
    cliente: {
      _id: 13078214,
      documento: "13.078.214-7",
      nombre: "KATHERINE ANDREA CONCHA MONTECINOS",
      categoria: "REGULAR"
    },
    camion: {
      _id: "AQDD04",
      tipo: "Tradicional 6 Toneladas",
      marca: "Nissan",
      valor_dia: 37500
    },
    fecha_inicio: ISODate("2025-03-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-03-04T00:00:00Z"),
    dias: 1,
    dias_solicitados: 1,
    estado: "FINALIZADO",
    costo: {
      base: 37500,
      descuento_pct: 0.05,
      descuento: 1875,
      total: 35625,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-03-04T12:00:00Z"),
        monto: 35625,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00054"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-03-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 35625
      },
      {
        fecha: ISODate("2025-03-04T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 35625
      }
    ],
    observaciones: ""
  },
  {
    _id: 55,
    cliente: {
      _id: 12189232,
      documento: "12.189.232-8",
      nombre: "XIMENA MARGARITA DELGADO GALLEGOS",
      categoria: "REGULAR"
    },
    camion: {
      _id: "VR1003",
      tipo: "Tradicional 6 Toneladas",
      marca: "Mercedes Benz",
      valor_dia: 35000
    },
    fecha_inicio: ISODate("2025-03-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-03-04T00:00:00Z"),
    dias: 1,
    dias_solicitados: 1,
    estado: "FINALIZADO",
    costo: {
      base: 35000,
      descuento_pct: 0.05,
      descuento: 1750,
      total: 33250,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-03-04T12:00:00Z"),
        monto: 33250,
        medio: "TARJETA",
        referencia: "PAG-00055"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-03-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 33250
      },
      {
        fecha: ISODate("2025-03-04T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 33250
      }
    ],
    observaciones: ""
  },
  {
    _id: 56,
    cliente: {
      _id: 8533901,
      documento: "8.533.901-9",
      nombre: "CRISTIAN QUEZADA VILLENA",
      categoria: "REGULAR"
    },
    camion: {
      _id: "AHEW11",
      tipo: "Trailer",
      marca: "Kia",
      valor_dia: 14500
    },
    fecha_inicio: ISODate("2025-03-03T00:00:00Z"),
    fecha_devolucion: ISODate("2025-03-04T00:00:00Z"),
    dias: 1,
    dias_solicitados: 1,
    estado: "FINALIZADO",
    costo: {
      base: 14500,
      descuento_pct: 0.05,
      descuento: 725,
      total: 13775,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2025-03-04T11:00:00Z"),
        monto: 5510,
        medio: "EFECTIVO",
        referencia: "PAG-00056-A"
      },
      {
        fecha: ISODate("2025-03-04T16:00:00Z"),
        monto: 8265,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00056-B"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2025-03-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 13775
      },
      {
        fecha: ISODate("2025-03-04T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 13775
      }
    ],
    observaciones: ""
  },
  {
    _id: 57,
    cliente: {
      _id: 10639521,
      documento: "10.639.521-0",
      nombre: "MIGUEL ANGEL UVAL RIQUELME",
      categoria: "VIP / FRECUENTE"
    },
    camion: {
      _id: "AA1001",
      tipo: "Trailer",
      marca: "Toyota",
      valor_dia: 23000
    },
    fecha_inicio: ISODate("2026-03-03T00:00:00Z"),
    fecha_devolucion: ISODate("2026-03-07T00:00:00Z"),
    dias: 4,
    dias_solicitados: 1,
    estado: "FINALIZADO",
    costo: {
      base: 92000,
      descuento_pct: 0.15,
      descuento: 13800,
      total: 78200,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-03-07T12:00:00Z"),
        monto: 78200,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00057"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-03-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 78200
      },
      {
        fecha: ISODate("2026-03-07T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 78200
      }
    ],
    observaciones: ""
  },
  {
    _id: 58,
    cliente: {
      _id: 11657132,
      documento: "11.657.132-8",
      nombre: "RONNY ABEL ACUÑA BARRERA",
      categoria: "VIP / FRECUENTE"
    },
    camion: {
      _id: "AA1001",
      tipo: "Trailer",
      marca: "Toyota",
      valor_dia: 23000
    },
    fecha_inicio: ISODate("2026-03-05T00:00:00Z"),
    fecha_devolucion: ISODate("2026-03-10T00:00:00Z"),
    dias: 5,
    dias_solicitados: 5,
    estado: "FINALIZADO",
    costo: {
      base: 115000,
      descuento_pct: 0.15,
      descuento: 17250,
      total: 97750,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-03-10T12:00:00Z"),
        monto: 97750,
        medio: "TARJETA",
        referencia: "PAG-00058"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-03-05T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 97750
      },
      {
        fecha: ISODate("2026-03-10T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 97750
      }
    ],
    observaciones: ""
  },
  {
    _id: 59,
    cliente: {
      _id: 11657132,
      documento: "11.657.132-8",
      nombre: "RONNY ABEL ACUÑA BARRERA",
      categoria: "VIP / FRECUENTE"
    },
    camion: {
      _id: "AA1001",
      tipo: "Trailer",
      marca: "Toyota",
      valor_dia: 23000
    },
    fecha_inicio: ISODate("2026-03-13T00:00:00Z"),
    fecha_devolucion: ISODate("2026-03-23T00:00:00Z"),
    dias: 10,
    dias_solicitados: 8,
    estado: "FINALIZADO",
    costo: {
      base: 230000,
      descuento_pct: 0.15,
      descuento: 34500,
      total: 195500,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-03-23T12:00:00Z"),
        monto: 195500,
        medio: "EFECTIVO",
        referencia: "PAG-00059"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-03-13T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 195500
      },
      {
        fecha: ISODate("2026-03-23T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 195500
      }
    ],
    observaciones: ""
  },
  {
    _id: 60,
    cliente: {
      _id: 10639521,
      documento: "10.639.521-0",
      nombre: "MIGUEL ANGEL UVAL RIQUELME",
      categoria: "VIP / FRECUENTE"
    },
    camion: {
      _id: "BT1002",
      tipo: "Frigorífico",
      marca: "WMW",
      valor_dia: 24000
    },
    fecha_inicio: ISODate("2026-03-23T00:00:00Z"),
    fecha_devolucion: ISODate("2026-04-30T00:00:00Z"),
    dias: 38,
    dias_solicitados: 7,
    estado: "FINALIZADO",
    costo: {
      base: 912000,
      descuento_pct: 0.15,
      descuento: 136800,
      total: 775200,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-04-30T11:00:00Z"),
        monto: 310080,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00060-A"
      },
      {
        fecha: ISODate("2026-04-30T16:00:00Z"),
        monto: 465120,
        medio: "TARJETA",
        referencia: "PAG-00060-B"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-03-23T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 775200
      },
      {
        fecha: ISODate("2026-04-30T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 775200
      }
    ],
    observaciones: ""
  },
  {
    _id: 61,
    cliente: {
      _id: 10238830,
      documento: "10.238.830-3",
      nombre: "JUAN MIGUEL SOTO ARMAZAN",
      categoria: "REGULAR"
    },
    camion: {
      _id: "BC1002",
      tipo: "Frigorífico",
      marca: "Toyota",
      valor_dia: 24000
    },
    fecha_inicio: ISODate("2026-03-25T00:00:00Z"),
    fecha_devolucion: ISODate("2026-04-05T00:00:00Z"),
    dias: 11,
    dias_solicitados: 11,
    estado: "FINALIZADO",
    costo: {
      base: 264000,
      descuento_pct: 0.05,
      descuento: 13200,
      total: 250800,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-04-05T12:00:00Z"),
        monto: 250800,
        medio: "TARJETA",
        referencia: "PAG-00061"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-03-25T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 250800
      },
      {
        fecha: ISODate("2026-04-05T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 250800
      }
    ],
    observaciones: ""
  },
  {
    _id: 62,
    cliente: {
      _id: 12777063,
      documento: "12.777.063-4",
      nombre: "PABLO VILLENA CAVERO",
      categoria: "REGULAR"
    },
    camion: {
      _id: "BE1002",
      tipo: "Frigorífico",
      marca: "Lada",
      valor_dia: 24000
    },
    fecha_inicio: ISODate("2026-04-03T00:00:00Z"),
    fecha_devolucion: ISODate("2026-04-04T00:00:00Z"),
    dias: 1,
    dias_solicitados: 1,
    estado: "FINALIZADO",
    costo: {
      base: 24000,
      descuento_pct: 0.05,
      descuento: 1200,
      total: 22800,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-04-04T12:00:00Z"),
        monto: 22800,
        medio: "EFECTIVO",
        referencia: "PAG-00062"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-04-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 22800
      },
      {
        fecha: ISODate("2026-04-04T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 22800
      }
    ],
    observaciones: ""
  },
  {
    _id: 63,
    cliente: {
      _id: 12467572,
      documento: "12.467.572-5",
      nombre: "MIGUEL ARTURO RIQUELME BRIGNARDELLO",
      categoria: "REGULAR"
    },
    camion: {
      _id: "TY1003",
      tipo: "Tradicional 6 Toneladas",
      marca: "Lada",
      valor_dia: 35000
    },
    fecha_inicio: ISODate("2026-04-08T00:00:00Z"),
    fecha_devolucion: ISODate("2026-04-18T00:00:00Z"),
    dias: 10,
    dias_solicitados: 3,
    estado: "FINALIZADO",
    costo: {
      base: 350000,
      descuento_pct: 0.05,
      descuento: 17500,
      total: 332500,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-04-18T12:00:00Z"),
        monto: 332500,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00063"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-04-08T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 332500
      },
      {
        fecha: ISODate("2026-04-18T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 332500
      }
    ],
    observaciones: ""
  },
  {
    _id: 64,
    cliente: {
      _id: 12866487,
      documento: "12.866.487-6",
      nombre: "LORENA ANDREA STOLLER VARGAS",
      categoria: "REGULAR"
    },
    camion: {
      _id: "AHEW11",
      tipo: "Trailer",
      marca: "Kia",
      valor_dia: 14500
    },
    fecha_inicio: ISODate("2026-04-13T00:00:00Z"),
    fecha_devolucion: ISODate("2026-04-17T00:00:00Z"),
    dias: 4,
    dias_solicitados: 4,
    estado: "FINALIZADO",
    costo: {
      base: 58000,
      descuento_pct: 0.05,
      descuento: 2900,
      total: 55100,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-04-17T11:00:00Z"),
        monto: 22040,
        medio: "TARJETA",
        referencia: "PAG-00064-A"
      },
      {
        fecha: ISODate("2026-04-17T16:00:00Z"),
        monto: 33060,
        medio: "EFECTIVO",
        referencia: "PAG-00064-B"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-04-13T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 55100
      },
      {
        fecha: ISODate("2026-04-17T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 55100
      }
    ],
    observaciones: ""
  },
  {
    _id: 65,
    cliente: {
      _id: 11657132,
      documento: "11.657.132-8",
      nombre: "RONNY ABEL ACUÑA BARRERA",
      categoria: "VIP / FRECUENTE"
    },
    camion: {
      _id: "TY1003",
      tipo: "Tradicional 6 Toneladas",
      marca: "Lada",
      valor_dia: 35000
    },
    fecha_inicio: ISODate("2026-04-24T00:00:00Z"),
    fecha_devolucion: ISODate("2026-05-14T00:00:00Z"),
    dias: 20,
    dias_solicitados: 9,
    estado: "FINALIZADO",
    costo: {
      base: 700000,
      descuento_pct: 0.15,
      descuento: 105000,
      total: 595000,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-05-14T12:00:00Z"),
        monto: 595000,
        medio: "EFECTIVO",
        referencia: "PAG-00065"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-04-24T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 595000
      },
      {
        fecha: ISODate("2026-05-14T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 595000
      }
    ],
    observaciones: ""
  },
  {
    _id: 66,
    cliente: {
      _id: 12487147,
      documento: "12.487.147-9",
      nombre: "JUAN ANDRES MARIN ARAVENA",
      categoria: "REGULAR"
    },
    camion: {
      _id: "BC1002",
      tipo: "Frigorífico",
      marca: "Toyota",
      valor_dia: 24000
    },
    fecha_inicio: ISODate("2026-05-18T00:00:00Z"),
    fecha_devolucion: ISODate("2026-05-20T00:00:00Z"),
    dias: 2,
    dias_solicitados: 2,
    estado: "FINALIZADO",
    costo: {
      base: 48000,
      descuento_pct: 0.05,
      descuento: 2400,
      total: 45600,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-05-20T12:00:00Z"),
        monto: 45600,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00066"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-05-18T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 45600
      },
      {
        fecha: ISODate("2026-05-20T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 45600
      }
    ],
    observaciones: ""
  },
  {
    _id: 67,
    cliente: {
      _id: 12487147,
      documento: "12.487.147-9",
      nombre: "JUAN ANDRES MARIN ARAVENA",
      categoria: "REGULAR"
    },
    camion: {
      _id: "TY1003",
      tipo: "Tradicional 6 Toneladas",
      marca: "Lada",
      valor_dia: 35000
    },
    fecha_inicio: ISODate("2026-05-03T00:00:00Z"),
    fecha_devolucion: ISODate("2026-05-13T00:00:00Z"),
    dias: 10,
    dias_solicitados: 8,
    estado: "FINALIZADO",
    costo: {
      base: 350000,
      descuento_pct: 0.05,
      descuento: 17500,
      total: 332500,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-05-13T12:00:00Z"),
        monto: 332500,
        medio: "TARJETA",
        referencia: "PAG-00067"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-05-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 332500
      },
      {
        fecha: ISODate("2026-05-13T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 332500
      }
    ],
    observaciones: ""
  },
  {
    _id: 68,
    cliente: {
      _id: 12817700,
      documento: "12.817.700-K",
      nombre: "CLAUDIA VARGAS GARAY",
      categoria: "REGULAR"
    },
    camion: {
      _id: "BE1002",
      tipo: "Frigorífico",
      marca: "Lada",
      valor_dia: 24000
    },
    fecha_inicio: ISODate("2026-05-11T00:00:00Z"),
    fecha_devolucion: ISODate("2026-05-22T00:00:00Z"),
    dias: 11,
    dias_solicitados: 11,
    estado: "FINALIZADO",
    costo: {
      base: 264000,
      descuento_pct: 0.05,
      descuento: 13200,
      total: 250800,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-05-22T11:00:00Z"),
        monto: 100320,
        medio: "EFECTIVO",
        referencia: "PAG-00068-A"
      },
      {
        fecha: ISODate("2026-05-22T16:00:00Z"),
        monto: 150480,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00068-B"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-05-11T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 250800
      },
      {
        fecha: ISODate("2026-05-22T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 250800
      }
    ],
    observaciones: ""
  },
  {
    _id: 69,
    cliente: {
      _id: 9499044,
      documento: "9.499.044-5",
      nombre: "CLAUDIO ROBERTO ROJAS ACHA",
      categoria: "REGULAR"
    },
    camion: {
      _id: "FG1001",
      tipo: "Tradicional 6 Toneladas",
      marca: "Kia",
      valor_dia: 23000
    },
    fecha_inicio: ISODate("2026-06-17T00:00:00Z"),
    fecha_devolucion: ISODate("2026-06-18T00:00:00Z"),
    dias: 1,
    dias_solicitados: 1,
    estado: "FINALIZADO",
    costo: {
      base: 23000,
      descuento_pct: 0.05,
      descuento: 1150,
      total: 21850,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-06-18T12:00:00Z"),
        monto: 21850,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00069"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-06-17T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 21850
      },
      {
        fecha: ISODate("2026-06-18T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 21850
      }
    ],
    observaciones: ""
  },
  {
    _id: 70,
    cliente: {
      _id: 11996940,
      documento: "11.996.940-6",
      nombre: "JUAN ANTONIO ORELLANA SAAVEDRA",
      categoria: "REGULAR"
    },
    camion: {
      _id: "WE1002",
      tipo: "Frigorífico",
      marca: "Kia",
      valor_dia: 24000
    },
    fecha_inicio: ISODate("2026-06-07T00:00:00Z"),
    fecha_devolucion: ISODate("2026-06-09T00:00:00Z"),
    dias: 2,
    dias_solicitados: 2,
    estado: "FINALIZADO",
    costo: {
      base: 48000,
      descuento_pct: 0.05,
      descuento: 2400,
      total: 45600,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-06-09T12:00:00Z"),
        monto: 45600,
        medio: "TARJETA",
        referencia: "PAG-00070"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-06-07T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 45600
      },
      {
        fecha: ISODate("2026-06-09T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 45600
      }
    ],
    observaciones: ""
  },
  {
    _id: 71,
    cliente: {
      _id: 14558221,
      documento: "14.558.221-7",
      nombre: "ALAN MAURICIO PASTEN JORQUERA",
      categoria: "REGULAR"
    },
    camion: {
      _id: "VR1003",
      tipo: "Tradicional 6 Toneladas",
      marca: "Mercedes Benz",
      valor_dia: 35000
    },
    fecha_inicio: ISODate("2026-06-13T00:00:00Z"),
    fecha_devolucion: ISODate("2026-06-16T00:00:00Z"),
    dias: 3,
    dias_solicitados: 3,
    estado: "FINALIZADO",
    costo: {
      base: 105000,
      descuento_pct: 0.05,
      descuento: 5250,
      total: 99750,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-06-16T12:00:00Z"),
        monto: 99750,
        medio: "EFECTIVO",
        referencia: "PAG-00071"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-06-13T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 99750
      },
      {
        fecha: ISODate("2026-06-16T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 99750
      }
    ],
    observaciones: ""
  },
  {
    _id: 72,
    cliente: {
      _id: 12459100,
      documento: "12.459.100-8",
      nombre: "SERGIO POBLETE FUENTES",
      categoria: "REGULAR"
    },
    camion: {
      _id: "VR1003",
      tipo: "Tradicional 6 Toneladas",
      marca: "Mercedes Benz",
      valor_dia: 35000
    },
    fecha_inicio: ISODate("2026-06-03T00:00:00Z"),
    fecha_devolucion: ISODate("2026-06-07T00:00:00Z"),
    dias: 4,
    dias_solicitados: 4,
    estado: "FINALIZADO",
    costo: {
      base: 140000,
      descuento_pct: 0.05,
      descuento: 7000,
      total: 133000,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-06-07T11:00:00Z"),
        monto: 53200,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00072-A"
      },
      {
        fecha: ISODate("2026-06-07T16:00:00Z"),
        monto: 79800,
        medio: "TARJETA",
        referencia: "PAG-00072-B"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-06-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 133000
      },
      {
        fecha: ISODate("2026-06-07T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 133000
      }
    ],
    observaciones: ""
  },
  {
    _id: 73,
    cliente: {
      _id: 8716085,
      documento: "8.716.085-9",
      nombre: "VICTOR HUGO HORMAZABAL SAGREDO",
      categoria: "REGULAR"
    },
    camion: {
      _id: "WE1002",
      tipo: "Frigorífico",
      marca: "Kia",
      valor_dia: 24000
    },
    fecha_inicio: ISODate("2026-06-08T00:00:00Z"),
    fecha_devolucion: ISODate("2026-06-13T00:00:00Z"),
    dias: 5,
    dias_solicitados: 5,
    estado: "FINALIZADO",
    costo: {
      base: 120000,
      descuento_pct: 0.05,
      descuento: 6000,
      total: 114000,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-06-13T12:00:00Z"),
        monto: 114000,
        medio: "TARJETA",
        referencia: "PAG-00073"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-06-08T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 114000
      },
      {
        fecha: ISODate("2026-06-13T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 114000
      }
    ],
    observaciones: ""
  },
  {
    _id: 74,
    cliente: {
      _id: 12503185,
      documento: "12.503.185-0",
      nombre: "JEAN PAUL SILVA GONZALEZ",
      categoria: "REGULAR"
    },
    camion: {
      _id: "AHEW11",
      tipo: "Trailer",
      marca: "Kia",
      valor_dia: 14500
    },
    fecha_inicio: ISODate("2026-07-03T00:00:00Z"),
    fecha_devolucion: ISODate("2026-07-09T00:00:00Z"),
    dias: 6,
    dias_solicitados: 6,
    estado: "FINALIZADO",
    costo: {
      base: 87000,
      descuento_pct: 0.05,
      descuento: 4350,
      total: 82650,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-07-09T12:00:00Z"),
        monto: 82650,
        medio: "EFECTIVO",
        referencia: "PAG-00074"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-07-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 82650
      },
      {
        fecha: ISODate("2026-07-09T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 82650
      }
    ],
    observaciones: ""
  },
  {
    _id: 75,
    cliente: {
      _id: 12503185,
      documento: "12.503.185-0",
      nombre: "JEAN PAUL SILVA GONZALEZ",
      categoria: "REGULAR"
    },
    camion: {
      _id: "FG1001",
      tipo: "Tradicional 6 Toneladas",
      marca: "Kia",
      valor_dia: 23000
    },
    fecha_inicio: ISODate("2026-07-03T00:00:00Z"),
    fecha_devolucion: ISODate("2026-07-10T00:00:00Z"),
    dias: 7,
    dias_solicitados: 7,
    estado: "FINALIZADO",
    costo: {
      base: 161000,
      descuento_pct: 0.05,
      descuento: 8050,
      total: 152950,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-07-10T12:00:00Z"),
        monto: 152950,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00075"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-07-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 152950
      },
      {
        fecha: ISODate("2026-07-10T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 152950
      }
    ],
    observaciones: ""
  },
  {
    _id: 76,
    cliente: {
      _id: 10586995,
      documento: "10.586.995-1",
      nombre: "JOSE LUIS MUÑOZ FERNANDEZ",
      categoria: "REGULAR"
    },
    camion: {
      _id: "BE1002",
      tipo: "Frigorífico",
      marca: "Lada",
      valor_dia: 24000
    },
    fecha_inicio: ISODate("2026-07-03T00:00:00Z"),
    fecha_devolucion: ISODate("2026-07-11T00:00:00Z"),
    dias: 8,
    dias_solicitados: 8,
    estado: "FINALIZADO",
    costo: {
      base: 192000,
      descuento_pct: 0.05,
      descuento: 9600,
      total: 182400,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-07-11T11:00:00Z"),
        monto: 72960,
        medio: "TARJETA",
        referencia: "PAG-00076-A"
      },
      {
        fecha: ISODate("2026-07-11T16:00:00Z"),
        monto: 109440,
        medio: "EFECTIVO",
        referencia: "PAG-00076-B"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-07-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 182400
      },
      {
        fecha: ISODate("2026-07-11T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 182400
      }
    ],
    observaciones: ""
  },
  {
    _id: 77,
    cliente: {
      _id: 11949670,
      documento: "11.949.670-2",
      nombre: "CLAUDIO CONTRERAS MIRANDA",
      categoria: "REGULAR"
    },
    camion: {
      _id: "WE1002",
      tipo: "Frigorífico",
      marca: "Kia",
      valor_dia: 24000
    },
    fecha_inicio: ISODate("2026-07-01T00:00:00Z"),
    fecha_devolucion: ISODate("2026-07-13T00:00:00Z"),
    dias: 12,
    dias_solicitados: 9,
    estado: "FINALIZADO",
    costo: {
      base: 288000,
      descuento_pct: 0.05,
      descuento: 14400,
      total: 273600,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-07-13T12:00:00Z"),
        monto: 273600,
        medio: "EFECTIVO",
        referencia: "PAG-00077"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-07-01T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 273600
      },
      {
        fecha: ISODate("2026-07-13T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 273600
      }
    ],
    observaciones: ""
  },
  {
    _id: 78,
    cliente: {
      _id: 9771046,
      documento: "9.771.046-3",
      nombre: "LUIS ALFREDO ZAMORANO ELIZONDO",
      categoria: "REGULAR"
    },
    camion: {
      _id: "TY1003",
      tipo: "Tradicional 6 Toneladas",
      marca: "Lada",
      valor_dia: 35000
    },
    fecha_inicio: ISODate("2026-08-03T00:00:00Z"),
    fecha_devolucion: ISODate("2026-08-13T00:00:00Z"),
    dias: 10,
    dias_solicitados: 3,
    estado: "FINALIZADO",
    costo: {
      base: 350000,
      descuento_pct: 0.05,
      descuento: 17500,
      total: 332500,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-08-13T12:00:00Z"),
        monto: 332500,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00078"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-08-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 332500
      },
      {
        fecha: ISODate("2026-08-13T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 332500
      }
    ],
    observaciones: ""
  },
  {
    _id: 79,
    cliente: {
      _id: 12095272,
      documento: "12.095.272-4",
      nombre: "DAMASO ROJAS RODRIGUEZ",
      categoria: "REGULAR"
    },
    camion: {
      _id: "TY1003",
      tipo: "Tradicional 6 Toneladas",
      marca: "Lada",
      valor_dia: 35000
    },
    fecha_inicio: ISODate("2026-08-03T00:00:00Z"),
    fecha_devolucion: ISODate("2026-08-08T00:00:00Z"),
    dias: 5,
    dias_solicitados: 5,
    estado: "FINALIZADO",
    costo: {
      base: 175000,
      descuento_pct: 0.05,
      descuento: 8750,
      total: 166250,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-08-08T12:00:00Z"),
        monto: 166250,
        medio: "TARJETA",
        referencia: "PAG-00079"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-08-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 166250
      },
      {
        fecha: ISODate("2026-08-08T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 166250
      }
    ],
    observaciones: ""
  },
  {
    _id: 80,
    cliente: {
      _id: 14632410,
      documento: "14.632.410-5",
      nombre: "MONICA DEL CARMEN VILLANUEVA YEPES",
      categoria: "REGULAR"
    },
    camion: {
      _id: "AHEW11",
      tipo: "Trailer",
      marca: "Kia",
      valor_dia: 14500
    },
    fecha_inicio: ISODate("2026-08-13T00:00:00Z"),
    fecha_devolucion: ISODate("2026-08-20T00:00:00Z"),
    dias: 7,
    dias_solicitados: 7,
    estado: "FINALIZADO",
    costo: {
      base: 101500,
      descuento_pct: 0.05,
      descuento: 5075,
      total: 96425,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-08-20T11:00:00Z"),
        monto: 38570,
        medio: "EFECTIVO",
        referencia: "PAG-00080-A"
      },
      {
        fecha: ISODate("2026-08-20T16:00:00Z"),
        monto: 57855,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00080-B"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-08-13T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 96425
      },
      {
        fecha: ISODate("2026-08-20T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 96425
      }
    ],
    observaciones: ""
  },
  {
    _id: 81,
    cliente: {
      _id: 9798044,
      documento: "9.798.044-9",
      nombre: "JUAN ANTONIO MALTRAIN CORTES",
      categoria: "REGULAR"
    },
    camion: {
      _id: "AHEW11",
      tipo: "Trailer",
      marca: "Kia",
      valor_dia: 14500
    },
    fecha_inicio: ISODate("2026-08-03T00:00:00Z"),
    fecha_devolucion: ISODate("2026-08-19T00:00:00Z"),
    dias: 16,
    dias_solicitados: 6,
    estado: "FINALIZADO",
    costo: {
      base: 232000,
      descuento_pct: 0.05,
      descuento: 11600,
      total: 220400,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-08-19T12:00:00Z"),
        monto: 220400,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00081"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-08-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 220400
      },
      {
        fecha: ISODate("2026-08-19T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 220400
      }
    ],
    observaciones: ""
  },
  {
    _id: 82,
    cliente: {
      _id: 12832359,
      documento: "12.832.359-0",
      nombre: "CARLOS ANTONIO SALAS TORO",
      categoria: "REGULAR"
    },
    camion: {
      _id: "BE1002",
      tipo: "Frigorífico",
      marca: "Lada",
      valor_dia: 24000
    },
    fecha_inicio: ISODate("2026-08-03T00:00:00Z"),
    fecha_devolucion: ISODate("2026-08-10T00:00:00Z"),
    dias: 7,
    dias_solicitados: 7,
    estado: "FINALIZADO",
    costo: {
      base: 168000,
      descuento_pct: 0.05,
      descuento: 8400,
      total: 159600,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-08-10T12:00:00Z"),
        monto: 159600,
        medio: "TARJETA",
        referencia: "PAG-00082"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-08-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 159600
      },
      {
        fecha: ISODate("2026-08-10T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 159600
      }
    ],
    observaciones: ""
  },
  {
    _id: 83,
    cliente: {
      _id: 12302426,
      documento: "12.302.426-1",
      nombre: "ALEX ALVARADO ARAUNA",
      categoria: "REGULAR"
    },
    camion: {
      _id: "TY1003",
      tipo: "Tradicional 6 Toneladas",
      marca: "Lada",
      valor_dia: 35000
    },
    fecha_inicio: ISODate("2026-08-03T00:00:00Z"),
    fecha_devolucion: ISODate("2026-08-13T00:00:00Z"),
    dias: 10,
    dias_solicitados: 7,
    estado: "FINALIZADO",
    costo: {
      base: 350000,
      descuento_pct: 0.05,
      descuento: 17500,
      total: 332500,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-08-13T12:00:00Z"),
        monto: 332500,
        medio: "EFECTIVO",
        referencia: "PAG-00083"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-08-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 332500
      },
      {
        fecha: ISODate("2026-08-13T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 332500
      }
    ],
    observaciones: ""
  },
  {
    _id: 84,
    cliente: {
      _id: 12467533,
      documento: "12.467.533-3",
      nombre: "JUAN BAUTISTA HERNANDEZ DIAZ",
      categoria: "REGULAR"
    },
    camion: {
      _id: "TY1003",
      tipo: "Tradicional 6 Toneladas",
      marca: "Lada",
      valor_dia: 35000
    },
    fecha_inicio: ISODate("2026-08-03T00:00:00Z"),
    fecha_devolucion: ISODate("2026-08-23T00:00:00Z"),
    dias: 20,
    dias_solicitados: 7,
    estado: "FINALIZADO",
    costo: {
      base: 700000,
      descuento_pct: 0.05,
      descuento: 35000,
      total: 665000,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-08-23T11:00:00Z"),
        monto: 266000,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00084-A"
      },
      {
        fecha: ISODate("2026-08-23T16:00:00Z"),
        monto: 399000,
        medio: "TARJETA",
        referencia: "PAG-00084-B"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-08-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 665000
      },
      {
        fecha: ISODate("2026-08-23T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 665000
      }
    ],
    observaciones: ""
  },
  {
    _id: 85,
    cliente: {
      _id: 12470801,
      documento: "12.470.801-4",
      nombre: "JACQUELINE CAROLINA SANCHEZ RIVERA",
      categoria: "REGULAR"
    },
    camion: {
      _id: "ASEZ11",
      tipo: "Camión 3/4",
      marca: "Toyota",
      valor_dia: 14500
    },
    fecha_inicio: ISODate("2026-07-03T00:00:00Z"),
    fecha_devolucion: ISODate("2026-07-23T00:00:00Z"),
    dias: 20,
    dias_solicitados: 8,
    estado: "FINALIZADO",
    costo: {
      base: 290000,
      descuento_pct: 0.05,
      descuento: 14500,
      total: 275500,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-07-23T12:00:00Z"),
        monto: 275500,
        medio: "TARJETA",
        referencia: "PAG-00085"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-07-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 275500
      },
      {
        fecha: ISODate("2026-07-23T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 275500
      }
    ],
    observaciones: ""
  },
  {
    _id: 86,
    cliente: {
      _id: 13035746,
      documento: "13.035.746-5",
      nombre: "DANIEL MAURICIO LARA LECAROS",
      categoria: "REGULAR"
    },
    camion: {
      _id: "AQDD04",
      tipo: "Tradicional 6 Toneladas",
      marca: "Nissan",
      valor_dia: 37500
    },
    fecha_inicio: ISODate("2026-07-03T00:00:00Z"),
    fecha_devolucion: ISODate("2026-07-07T00:00:00Z"),
    dias: 4,
    dias_solicitados: 4,
    estado: "FINALIZADO",
    costo: {
      base: 150000,
      descuento_pct: 0.05,
      descuento: 7500,
      total: 142500,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-07-07T12:00:00Z"),
        monto: 142500,
        medio: "EFECTIVO",
        referencia: "PAG-00086"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-07-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 142500
      },
      {
        fecha: ISODate("2026-07-07T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 142500
      }
    ],
    observaciones: ""
  },
  {
    _id: 87,
    cliente: {
      _id: 13035746,
      documento: "13.035.746-5",
      nombre: "DANIEL MAURICIO LARA LECAROS",
      categoria: "REGULAR"
    },
    camion: {
      _id: "AHEW11",
      tipo: "Trailer",
      marca: "Kia",
      valor_dia: 14500
    },
    fecha_inicio: ISODate("2026-07-03T00:00:00Z"),
    fecha_devolucion: ISODate("2026-07-09T00:00:00Z"),
    dias: 6,
    dias_solicitados: 3,
    estado: "FINALIZADO",
    costo: {
      base: 87000,
      descuento_pct: 0.05,
      descuento: 4350,
      total: 82650,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-07-09T12:00:00Z"),
        monto: 82650,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00087"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-07-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 82650
      },
      {
        fecha: ISODate("2026-07-09T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 82650
      }
    ],
    observaciones: ""
  },
  {
    _id: 88,
    cliente: {
      _id: 12866998,
      documento: "12.866.998-K",
      nombre: "CRISTIAN ALEJANDRO AVILA RETAMALES",
      categoria: "REGULAR"
    },
    camion: {
      _id: "TY1003",
      tipo: "Tradicional 6 Toneladas",
      marca: "Lada",
      valor_dia: 35000
    },
    fecha_inicio: ISODate("2026-07-03T00:00:00Z"),
    fecha_devolucion: ISODate("2026-07-05T00:00:00Z"),
    dias: 2,
    dias_solicitados: 2,
    estado: "FINALIZADO",
    costo: {
      base: 70000,
      descuento_pct: 0.05,
      descuento: 3500,
      total: 66500,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-07-05T11:00:00Z"),
        monto: 26600,
        medio: "TARJETA",
        referencia: "PAG-00088-A"
      },
      {
        fecha: ISODate("2026-07-05T16:00:00Z"),
        monto: 39900,
        medio: "EFECTIVO",
        referencia: "PAG-00088-B"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-07-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 66500
      },
      {
        fecha: ISODate("2026-07-05T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 66500
      }
    ],
    observaciones: ""
  },
  {
    _id: 89,
    cliente: {
      _id: 11872936,
      documento: "11.872.936-0",
      nombre: "LUIS VIDAL OSSES",
      categoria: "REGULAR"
    },
    camion: {
      _id: "VR1003",
      tipo: "Tradicional 6 Toneladas",
      marca: "Mercedes Benz",
      valor_dia: 35000
    },
    fecha_inicio: ISODate("2026-07-03T00:00:00Z"),
    fecha_devolucion: ISODate("2026-07-04T00:00:00Z"),
    dias: 1,
    dias_solicitados: 1,
    estado: "FINALIZADO",
    costo: {
      base: 35000,
      descuento_pct: 0.05,
      descuento: 1750,
      total: 33250,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-07-04T12:00:00Z"),
        monto: 33250,
        medio: "EFECTIVO",
        referencia: "PAG-00089"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-07-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 33250
      },
      {
        fecha: ISODate("2026-07-04T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 33250
      }
    ],
    observaciones: ""
  },
  {
    _id: 90,
    cliente: {
      _id: 14526736,
      documento: "14.526.736-1",
      nombre: "ROSA EMILIA VALENZUELA MONTOYA",
      categoria: "REGULAR"
    },
    camion: {
      _id: "AZ1001",
      tipo: "Tradicional 6 Toneladas",
      marca: "Citroen",
      valor_dia: 23000
    },
    fecha_inicio: ISODate("2026-07-03T00:00:00Z"),
    fecha_devolucion: ISODate("2026-07-10T00:00:00Z"),
    dias: 7,
    dias_solicitados: 6,
    estado: "FINALIZADO",
    costo: {
      base: 161000,
      descuento_pct: 0.05,
      descuento: 8050,
      total: 152950,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-07-10T12:00:00Z"),
        monto: 152950,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00090"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-07-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 152950
      },
      {
        fecha: ISODate("2026-07-10T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 152950
      }
    ],
    observaciones: ""
  },
  {
    _id: 91,
    cliente: {
      _id: 9964101,
      documento: "9.964.101-2",
      nombre: "CARLOS RAUL MENESES RUBIO",
      categoria: "REGULAR"
    },
    camion: {
      _id: "AZ1001",
      tipo: "Tradicional 6 Toneladas",
      marca: "Citroen",
      valor_dia: 23000
    },
    fecha_inicio: ISODate("2026-07-03T00:00:00Z"),
    fecha_devolucion: ISODate("2026-07-08T00:00:00Z"),
    dias: 5,
    dias_solicitados: 5,
    estado: "FINALIZADO",
    costo: {
      base: 115000,
      descuento_pct: 0.05,
      descuento: 5750,
      total: 109250,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-07-08T12:00:00Z"),
        monto: 109250,
        medio: "TARJETA",
        referencia: "PAG-00091"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-07-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 109250
      },
      {
        fecha: ISODate("2026-07-08T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 109250
      }
    ],
    observaciones: ""
  },
  {
    _id: 92,
    cliente: {
      _id: 13072796,
      documento: "13.072.796-5",
      nombre: "WANDA ANDREA MEDINA CAMUS",
      categoria: "VIP / FRECUENTE"
    },
    camion: {
      _id: "VR1003",
      tipo: "Tradicional 6 Toneladas",
      marca: "Mercedes Benz",
      valor_dia: 35000
    },
    fecha_inicio: ISODate("2026-07-03T00:00:00Z"),
    fecha_devolucion: ISODate("2026-07-07T00:00:00Z"),
    dias: 4,
    dias_solicitados: 4,
    estado: "FINALIZADO",
    costo: {
      base: 140000,
      descuento_pct: 0.15,
      descuento: 21000,
      total: 119000,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-07-07T11:00:00Z"),
        monto: 47600,
        medio: "EFECTIVO",
        referencia: "PAG-00092-A"
      },
      {
        fecha: ISODate("2026-07-07T16:00:00Z"),
        monto: 71400,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00092-B"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-07-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 119000
      },
      {
        fecha: ISODate("2026-07-07T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 119000
      }
    ],
    observaciones: ""
  },
  {
    _id: 93,
    cliente: {
      _id: 13072796,
      documento: "13.072.796-5",
      nombre: "WANDA ANDREA MEDINA CAMUS",
      categoria: "VIP / FRECUENTE"
    },
    camion: {
      _id: "AQDD04",
      tipo: "Tradicional 6 Toneladas",
      marca: "Nissan",
      valor_dia: 37500
    },
    fecha_inicio: ISODate("2026-08-03T00:00:00Z"),
    fecha_devolucion: ISODate("2026-08-06T00:00:00Z"),
    dias: 3,
    dias_solicitados: 3,
    estado: "FINALIZADO",
    costo: {
      base: 112500,
      descuento_pct: 0.15,
      descuento: 16875,
      total: 95625,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-08-06T12:00:00Z"),
        monto: 95625,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00093"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-08-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 95625
      },
      {
        fecha: ISODate("2026-08-06T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 95625
      }
    ],
    observaciones: ""
  },
  {
    _id: 94,
    cliente: {
      _id: 13072796,
      documento: "13.072.796-5",
      nombre: "WANDA ANDREA MEDINA CAMUS",
      categoria: "VIP / FRECUENTE"
    },
    camion: {
      _id: "AQDD04",
      tipo: "Tradicional 6 Toneladas",
      marca: "Nissan",
      valor_dia: 37500
    },
    fecha_inicio: ISODate("2026-08-03T00:00:00Z"),
    fecha_devolucion: ISODate("2026-08-05T00:00:00Z"),
    dias: 2,
    dias_solicitados: 2,
    estado: "FINALIZADO",
    costo: {
      base: 75000,
      descuento_pct: 0.15,
      descuento: 11250,
      total: 63750,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-08-05T12:00:00Z"),
        monto: 63750,
        medio: "TARJETA",
        referencia: "PAG-00094"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-08-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 63750
      },
      {
        fecha: ISODate("2026-08-05T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 63750
      }
    ],
    observaciones: ""
  },
  {
    _id: 95,
    cliente: {
      _id: 12649650,
      documento: "12.649.650-6",
      nombre: "DIEGO ALBERTO CUADRA DISSI",
      categoria: "REGULAR"
    },
    camion: {
      _id: "AZ1001",
      tipo: "Tradicional 6 Toneladas",
      marca: "Citroen",
      valor_dia: 23000
    },
    fecha_inicio: ISODate("2026-08-03T00:00:00Z"),
    fecha_devolucion: ISODate("2026-08-04T00:00:00Z"),
    dias: 1,
    dias_solicitados: 1,
    estado: "FINALIZADO",
    costo: {
      base: 23000,
      descuento_pct: 0.05,
      descuento: 1150,
      total: 21850,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-08-04T12:00:00Z"),
        monto: 21850,
        medio: "EFECTIVO",
        referencia: "PAG-00095"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-08-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 21850
      },
      {
        fecha: ISODate("2026-08-04T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 21850
      }
    ],
    observaciones: ""
  },
  {
    _id: 96,
    cliente: {
      _id: 13078214,
      documento: "13.078.214-7",
      nombre: "KATHERINE ANDREA CONCHA MONTECINOS",
      categoria: "REGULAR"
    },
    camion: {
      _id: "AQDD04",
      tipo: "Tradicional 6 Toneladas",
      marca: "Nissan",
      valor_dia: 37500
    },
    fecha_inicio: ISODate("2026-07-03T00:00:00Z"),
    fecha_devolucion: ISODate("2026-07-04T00:00:00Z"),
    dias: 1,
    dias_solicitados: 1,
    estado: "FINALIZADO",
    costo: {
      base: 37500,
      descuento_pct: 0.05,
      descuento: 1875,
      total: 35625,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-07-04T11:00:00Z"),
        monto: 14250,
        medio: "TRANSFERENCIA",
        referencia: "PAG-00096-A"
      },
      {
        fecha: ISODate("2026-07-04T16:00:00Z"),
        monto: 21375,
        medio: "TARJETA",
        referencia: "PAG-00096-B"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-07-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 35625
      },
      {
        fecha: ISODate("2026-07-04T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 35625
      }
    ],
    observaciones: ""
  },
  {
    _id: 97,
    cliente: {
      _id: 12189232,
      documento: "12.189.232-8",
      nombre: "XIMENA MARGARITA DELGADO GALLEGOS",
      categoria: "REGULAR"
    },
    camion: {
      _id: "VR1003",
      tipo: "Tradicional 6 Toneladas",
      marca: "Mercedes Benz",
      valor_dia: 35000
    },
    fecha_inicio: ISODate("2026-08-03T00:00:00Z"),
    fecha_devolucion: ISODate("2026-08-04T00:00:00Z"),
    dias: 1,
    dias_solicitados: 1,
    estado: "FINALIZADO",
    costo: {
      base: 35000,
      descuento_pct: 0.05,
      descuento: 1750,
      total: 33250,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-08-04T12:00:00Z"),
        monto: 33250,
        medio: "TARJETA",
        referencia: "PAG-00097"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-08-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 33250
      },
      {
        fecha: ISODate("2026-08-04T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 33250
      }
    ],
    observaciones: ""
  },
  {
    _id: 98,
    cliente: {
      _id: 8533901,
      documento: "8.533.901-9",
      nombre: "CRISTIAN QUEZADA VILLENA",
      categoria: "REGULAR"
    },
    camion: {
      _id: "AHEW11",
      tipo: "Trailer",
      marca: "Kia",
      valor_dia: 14500
    },
    fecha_inicio: ISODate("2026-03-03T00:00:00Z"),
    fecha_devolucion: ISODate("2026-03-04T00:00:00Z"),
    dias: 1,
    dias_solicitados: 1,
    estado: "FINALIZADO",
    costo: {
      base: 14500,
      descuento_pct: 0.05,
      descuento: 725,
      total: 13775,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-03-04T12:00:00Z"),
        monto: 13775,
        medio: "EFECTIVO",
        referencia: "PAG-00098"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-03-03T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 13775
      },
      {
        fecha: ISODate("2026-03-04T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 13775
      }
    ],
    observaciones: ""
  },
  {
    _id: 1001,
    cliente: {
      _id: 13074837,
      documento: "13.074.837-1",
      nombre: "CESAR MAURICIO AMENGUAL SALDIAS",
      categoria: "REGULAR"
    },
    camion: {
      _id: "BT1002",
      tipo: "Frigorífico",
      marca: "WMW",
      valor_dia: 24000
    },
    fecha_inicio: ISODate("2026-11-18T00:00:00Z"),
    fecha_devolucion: ISODate("2026-11-28T00:00:00Z"),
    dias: 10,
    dias_solicitados: 10,
    estado: "EN_CURSO",
    costo: {
      base: 240000,
      descuento_pct: 0.05,
      descuento: 12000,
      total: 228000,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-11-18T10:00:00Z"),
        monto: 114000,
        medio: "EFECTIVO",
        referencia: "ABO-01001"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-11-18T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 228000
      },
      {
        fecha: ISODate("2026-11-18T10:15:00Z"),
        usuario: "operador_ventas",
        accion: "ENTREGA",
        detalle: "Camión entregado al cliente",
        monto: 0
      }
    ],
    observaciones: ""
  },
  {
    _id: 1002,
    cliente: {
      _id: 12467572,
      documento: "12.467.572-5",
      nombre: "MIGUEL ARTURO RIQUELME BRIGNARDELLO",
      categoria: "REGULAR"
    },
    camion: {
      _id: "TY1003",
      tipo: "Tradicional 6 Toneladas",
      marca: "Lada",
      valor_dia: 35000
    },
    fecha_inicio: ISODate("2026-11-20T00:00:00Z"),
    fecha_devolucion: ISODate("2026-11-27T00:00:00Z"),
    dias: 7,
    dias_solicitados: 7,
    estado: "EN_CURSO",
    costo: {
      base: 245000,
      descuento_pct: 0.05,
      descuento: 12250,
      total: 232750,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-11-20T10:00:00Z"),
        monto: 116375,
        medio: "TRANSFERENCIA",
        referencia: "ABO-01002"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-11-20T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 232750
      },
      {
        fecha: ISODate("2026-11-20T10:15:00Z"),
        usuario: "operador_ventas",
        accion: "ENTREGA",
        detalle: "Camión entregado al cliente",
        monto: 0
      }
    ],
    observaciones: ""
  },
  {
    _id: 1003,
    cliente: {
      _id: 10639521,
      documento: "10.639.521-0",
      nombre: "MIGUEL ANGEL UVAL RIQUELME",
      categoria: "VIP / FRECUENTE"
    },
    camion: {
      _id: "AA1001",
      tipo: "Trailer",
      marca: "Toyota",
      valor_dia: 23000
    },
    fecha_inicio: ISODate("2026-12-01T00:00:00Z"),
    fecha_devolucion: ISODate("2026-12-07T00:00:00Z"),
    dias: 6,
    dias_solicitados: 6,
    estado: "RESERVADO",
    costo: {
      base: 138000,
      descuento_pct: 0.15,
      descuento: 20700,
      total: 117300,
      moneda: "CLP"
    },
    pagos: [],
    auditoria: [
      {
        fecha: ISODate("2026-12-01T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 117300
      }
    ],
    observaciones: ""
  },
  {
    _id: 1004,
    cliente: {
      _id: 12866487,
      documento: "12.866.487-6",
      nombre: "LORENA ANDREA STOLLER VARGAS",
      categoria: "REGULAR"
    },
    camion: {
      _id: "AHEW11",
      tipo: "Trailer",
      marca: "Kia",
      valor_dia: 14500
    },
    fecha_inicio: ISODate("2026-11-10T00:00:00Z"),
    fecha_devolucion: ISODate("2026-11-30T00:00:00Z"),
    dias: 20,
    dias_solicitados: 20,
    estado: "EN_CURSO",
    costo: {
      base: 290000,
      descuento_pct: 0.05,
      descuento: 14500,
      total: 275500,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-11-10T10:00:00Z"),
        monto: 137750,
        medio: "EFECTIVO",
        referencia: "ABO-01004"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-11-10T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 275500
      },
      {
        fecha: ISODate("2026-11-10T10:15:00Z"),
        usuario: "operador_ventas",
        accion: "ENTREGA",
        detalle: "Camión entregado al cliente",
        monto: 0
      }
    ],
    observaciones: ""
  },
  {
    _id: 1005,
    cliente: {
      _id: 13074837,
      documento: "13.074.837-1",
      nombre: "CESAR MAURICIO AMENGUAL SALDIAS",
      categoria: "REGULAR"
    },
    camion: {
      _id: "BC1002",
      tipo: "Frigorífico",
      marca: "Toyota",
      valor_dia: 24000
    },
    fecha_inicio: ISODate("2026-12-05T00:00:00Z"),
    fecha_devolucion: ISODate("2026-12-12T00:00:00Z"),
    dias: 7,
    dias_solicitados: 7,
    estado: "RESERVADO",
    costo: {
      base: 168000,
      descuento_pct: 0.05,
      descuento: 8400,
      total: 159600,
      moneda: "CLP"
    },
    pagos: [],
    auditoria: [
      {
        fecha: ISODate("2026-12-05T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 159600
      }
    ],
    observaciones: ""
  },
  {
    _id: 1006,
    cliente: {
      _id: 11657132,
      documento: "11.657.132-8",
      nombre: "RONNY ABEL ACUÑA BARRERA",
      categoria: "VIP / FRECUENTE"
    },
    camion: {
      _id: "FG1001",
      tipo: "Tradicional 6 Toneladas",
      marca: "Kia",
      valor_dia: 23000
    },
    fecha_inicio: ISODate("2026-11-01T00:00:00Z"),
    fecha_devolucion: ISODate("2026-11-05T00:00:00Z"),
    dias: 4,
    dias_solicitados: 4,
    estado: "FINALIZADO",
    costo: {
      base: 92000,
      descuento_pct: 0.15,
      descuento: 13800,
      total: 78200,
      moneda: "CLP"
    },
    pagos: [
      {
        fecha: ISODate("2026-11-05T12:00:00Z"),
        monto: 78200,
        medio: "TARJETA",
        referencia: "PAG-01006"
      }
    ],
    auditoria: [
      {
        fecha: ISODate("2026-11-01T09:00:00Z"),
        usuario: "app_truck_rental",
        accion: "CREACION",
        detalle: "Registro del arriendo",
        monto: 78200
      },
      {
        fecha: ISODate("2026-11-05T17:30:00Z"),
        usuario: "operador_ventas",
        accion: "FINALIZACION",
        detalle: "Devolución del camión y cierre del contrato",
        monto: 78200
      }
    ],
    observaciones: ""
  }
];

bd.tipos_camion.insertMany(tiposCamion);
bd.clientes.insertMany(clientes);
bd.camiones.insertMany(camiones);
bd.arriendos.insertMany(arriendos);

print("Carga finalizada:");
printjson({
  clientes: bd.clientes.countDocuments(),
  camiones: bd.camiones.countDocuments(),
  arriendos: bd.arriendos.countDocuments(),
  tipos_camion: bd.tipos_camion.countDocuments()
});

// Prueba de validación: documento que incumple el esquema
try {
  bd.clientes.insertOne({
    _id: 1,
    documento: { tipo: "RUN", numero: 1, dv: "1", formateado: "1-1" },
    nombre: { pnombre: "SIN", appaterno: "APELLIDO", apmaterno: "FALTA", completo: "SIN APELLIDO" }
  });
  print("ERROR: el documento inválido fue aceptado.");
} catch (e) {
  print("VALIDACIÓN OK: inserción rechazada (código " + e.code + ").");
  print("Detalle: " + e.message);
}

// Comprobación de índices
print("Índices de arriendos:");
bd.arriendos.getIndexes().forEach(i => print("  - " + i.name));
