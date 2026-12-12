# INFORME BASE — Evaluación Parcial N°3 (BDY1103)
## Sistema Truck Rental (Oracle SQL/PL-SQL + MongoDB NoSQL)

**Asignatura:** BDY1103 – Base de Datos  
**Proyecto:** Truck Rental (arriendo de camiones)  
**Componentes entregados:**  
- Oracle: `1_1_6_crea_pobla_tablas_bd_TRUCK_RENTAL.sql`, `ScriptFinal (1).sql`  
- MongoDB: `01_creacion.js`, `02_carga_datos.js`, `03_crud.js`, `04_consultas_agregacion.js`, `03_crud_operaciones.js`  
- API/Front: `backend/` (REST), `frontend/` (React)

---

## a) Contexto del negocio (Truck Rental)
Truck Rental es una empresa dedicada al **arriendo de camiones** a clientes (personas/empresas) por períodos definidos. El negocio necesita:
- Administrar la **flota** (camiones, tipo, marca, tarifa diaria, garantía, responsable).
- Administrar **clientes** (identificación, contacto, comuna, tipo de cliente, estado civil, renta).
- Registrar **contratos/arriendos** (cliente, camión, fechas, días solicitados, devolución).
- Calcular costos y generar reportes comerciales/gerenciales.
- Mantener trazabilidad (auditoría) de operaciones sobre arriendos.
- Consultar información histórica y analítica (ingresos, ocupación, categorías).

La solución se implementa en un modelo híbrido:
- **Oracle (relacional)**: transaccional, integridad referencial, lógica de negocio en PL/SQL.
- **MongoDB (documental)**: lectura analítica/flexible, snapshots embebidos, consultas por historial y CRUD ágil.

## b) Modelo relacional Oracle (estructura base)
Script base: `1_1_6_crea_pobla_tablas_bd_TRUCK_RENTAL.sql`.

**Tablas principales:**
- `TIPO_SALUD`, `COMUNA`, `TIPO_CAMION`, `TIPO_CLIENTE`, `ESTADO_CIVIL`, `MARCA`
- `EMPLEADO` (FK a `COMUNA`, `ESTADO_CIVIL`, `TIPO_SALUD`)
- `CLIENTE` (FK a `COMUNA`, `TIPO_CLIENTE`, `ESTADO_CIVIL`)
- `CAMION` (FK a `EMPLEADO`, `MARCA`, `TIPO_CAMION`)
- `ARRIENDO_CAMION` (FK a `CLIENTE`, `CAMION`) — tabla de hechos/contratos
- `AUDITORIA_ARRIENDO` (creada en `ScriptFinal (1).sql`) — trazabilidad

**Secuencias:** `SEQ_PROVINCIA`, `SEQ_ESTCIVIL`, `SEQ_MARCA`, `SEQ_ARRIENDO`, `SQ_AUDIT_ARRIENDO`.

**Integridad:** PK/FK, `CHECK` (sexo empleado), `UNIQUE` (nombre comuna). Se poblan datos reales de prueba (comunas, tipos, empleados, clientes, camiones y arriendos).

## c) Uso de `RECORD` (PL/SQL)
En `PKG_TRUCK_RENTAL.PRC_GENERAR_REPORTE_GERENCIAL` se declara un **record explícito**:
```sql
TYPE tr_resumen_arriendo IS RECORD (
    nombre_completo VARCHAR2(150),
    patente_camion  VARCHAR2(10),
    dias_arriendo   NUMBER,
    costo_estimado  NUMBER
);
v_info_arriendo tr_resumen_arriendo;
```
**Uso:** agrupa temporalmente los datos de cada arriendo procesado por el cursor (cliente, patente, días, costo estimado) antes de imprimir/contabilizar. Facilita legibilidad y mantenimiento al manejar una estructura compuesta en memoria.

## d) Uso de `VARRAY` (PL/SQL)
En el mismo procedimiento se declara:
```sql
TYPE tv_tipos_camion IS VARRAY(5) OF VARCHAR2(1);
v_lista_tipos tv_tipos_camion := tv_tipos_camion('A', 'B', 'C', 'D', 'E');
```
**Uso:** recorre en forma controlada los tipos de camión (`A` a `E`) para generar el reporte gerencial por categoría. El `VARRAY` fija una colección acotada (5 tipos), adecuada al dominio conocido.

## e) Cursores (incluye anidados)
Se usan cursores explícitos con parámetro, anidados en lógica de procesamiento:
- `c_camiones(p_id_tipo VARCHAR2)`: obtiene camiones por tipo.
- `c_arriendos(p_patente VARCHAR2)`: obtiene arriendos/clientes para una patente.

**Anidamiento:**
1. Loop por `VARRAY` de tipos.
2. Loop por `c_camiones` del tipo actual.
3. Loop por `c_arriendos` de la patente actual.

Esto permite construir el reporte gerencial detallado por tipo → camión → arriendos.  
También se usa cursor parametrizado en `PKG_GESTION_CLIENTES.PRC_PROCESAR_HISTORIAL_CLIENTE` (`c_contratos_cliente`) para procesar contratos de un RUN.

## f) Manejo de excepciones
Se implementan excepciones predefinidas y definidas por usuario:

**Definidas por usuario:**
- `e_sin_historial` (PKG_TRUCK_RENTAL): se lanza cuando un camión no tiene arriendos; se captura y emite alerta controlada.
- `e_cliente_sin_contratos` (PKG_GESTION_CLIENTES): se lanza cuando el cliente no tiene contratos.

**Predefinidas / generales:**
- `NO_DATA_FOUND` (función `FN_TOTAL_CAMIONES_REGISTRADOS`, package body/función de categorización, reporte gerencial).
- `ZERO_DIVIDE` (reporte gerencial).
- `OTHERS` (captura errores inesperados con `SQLCODE`/`SQLERRM`).

**Efecto:** evita caídas del bloque, entrega mensajes de negocio claros y mantiene trazabilidad del error.

## g) Funciones almacenadas
Funciones globales (SQL/PLSQL):
- `FN_CALCULAR_COSTO_ESTIMADO(p_dias NUMBER, p_valor_dia NUMBER) RETURN NUMBER`  
  Calcula costo estimado (`NVL(p_dias,0) * NVL(p_valor_dia,0)`).
- `FN_TOTAL_CAMIONES_REGISTRADOS RETURN NUMBER`  
  Retorna total de camiones en `CAMION` (con manejo `NO_DATA_FOUND`).

Funciones en packages:
- `PKG_TRUCK_RENTAL` (privada): `FN_PRIVADA_FORMATO_RUT(p_numrun NUMBER)` formatea RUN.
- `PKG_GESTION_CLIENTES` (pública): `FN_CATEGORIZAR_CLIENTE(p_numrun_cli)` categoriza cliente por cantidad de arriendos (`VIP / FRECUENTE`, `REGULAR`, `OCASIONAL / NUEVO`).
- `PKG_GESTION_CLIENTES` (privada): `FN_PRIVADA_VALORIZAR_DESCUENTO(p_categoria)` retorna % descuento.

Las funciones se usan tanto en PL/SQL como en sentencias SQL (`SELECT ... FN_* ...`).

## h) Procedimientos almacenados
- `PKG_TRUCK_RENTAL.PRC_GENERAR_REPORTE_GERENCIAL`: reporte consolidado por tipo/camión/arriendo; calcula ingresos con `FN_CALCULAR_COSTO_ESTIMADO` y acumula total recaudado.
- `PKG_TRUCK_RENTAL.PRC_REPORTE_CLIENTE(p_numrun_cli)`: reporte individual (usa función privada de formato RUT y total de camiones).
- `PKG_GESTION_CLIENTES.PRC_PROCESAR_HISTORIAL_CLIENTE(p_numrun_cli)`: historial comercial por cliente, categoría, descuento y costo final por contrato.

Todos emiten salida por `DBMS_OUTPUT` (utilizada por la API/Frontend para consola en vivo).

## i) Packages (especificación y cuerpo)
Se implementaron 2 packages (modularización y encapsulamiento):

1. **`PKG_TRUCK_RENTAL`** (gerencial)
   - Spec: `PRC_GENERAR_REPORTE_GERENCIAL`, `PRC_REPORTE_CLIENTE`.
   - Body: incluye lógica de cursores/record/varray/excepciones y función privada `FN_PRIVADA_FORMATO_RUT`.

2. **`PKG_GESTION_CLIENTES`** (comercial)
   - Spec: `FN_CATEGORIZAR_CLIENTE`, `PRC_PROCESAR_HISTORIAL_CLIENTE`.
   - Body: implementa función pública/privada y procedimiento con cursor + excepciones.

**Beneficio:** separación por dominio (gerencial vs comercial), reutilización, ocultamiento de funciones privadas y mantenimiento más simple.

## j) Triggers y auditoría
- **Tabla:** `AUDITORIA_ARRIENDO` (`id_audit`, `id_arriendo`, `monto_registrado`, `fecha_registro`, `usuario`) + secuencia `SQ_AUDIT_ARRIENDO`.
- **`TRG_AUDITORIA_ARRIENDO`** (`AFTER INSERT OR UPDATE ON ARRIENDO_CAMION`, `FOR EACH ROW`):  
  obtiene `valor_arriendo_dia` desde `CAMION`, calcula días/monto (`FN_CALCULAR_COSTO_ESTIMADO`) e inserta registro de auditoría automáticamente.
- **`TRG_SEGURIDAD_ARRIENDOS_STMNT`** (`BEFORE INSERT OR UPDATE OR DELETE ON ARRIENDO_CAMION`, statement):  
  emite advertencia `DBMS_OUTPUT` si la operación ocurre fuera de horario laboral (08:00–20:00).

Se incluye bloque de prueba con `INSERT`/`UPDATE` y consulta a `AUDITORIA_ARRIENDO`, luego `ROLLBACK` para no alterar datos base.

## k) Ejecución y evidencia SQL/PL-SQL
`ScriptFinal (1).sql` demuestra:
- Creación de funciones, tabla de auditoría, secuencia y triggers.
- Creación de packages (spec/body).
- Bloque anónimo de prueba (`BEGIN ... END;`) invocando procedimientos.
- Invocación de funciones en `SELECT` (con y sin parámetros; sobre join; función de package).
- Invocación de procedimiento como sentencia (`CALL`).
- Prueba de triggers y consulta de auditoría.

Nombres clave referenciados por la API/frontend: `FN_CALCULAR_COSTO_ESTIMADO`, `FN_TOTAL_CAMIONES_REGISTRADOS`, `PKG_TRUCK_RENTAL.PRC_GENERAR_REPORTE_GERENCIAL`, `PKG_TRUCK_RENTAL.PRC_REPORTE_CLIENTE`, `PKG_GESTION_CLIENTES.FN_CATEGORIZAR_CLIENTE`, `PKG_GESTION_CLIENTES.PRC_PROCESAR_HISTORIAL_CLIENTE`, `AUDITORIA_ARRIENDO`.

## l) Modelo NoSQL (MongoDB) — diseño y justificación
Base: `truck_rental` (MongoDB). Script: `01_creacion.js`.

**Colecciones:**
- `clientes` (100 docs cargados)
- `camiones` (flota)
- `arriendos` (104 docs cargados)
- `tipos_camion`

**Validación:** `$jsonSchema` con `validationLevel: "strict"` y `validationAction: "error"` en todas las colecciones (campos requeridos, tipos BSON, enums de estado/categoría/medio de pago).

**Modelado documental (snapshot embebido):**
- `arriendos` embebe `cliente` (id, documento, nombre, categoría) y `camion` (id, tipo, marca, valor_día), además de `costo`, `pagos[]` y `auditoria[]`.
- `clientes` embebe `estadisticas` desnormalizadas para lectura rápida.
- `camiones` embebe `mantenciones[]` y `responsable`.

**Justificación vs Oracle:**
- Oracle garantiza integridad transaccional y reglas de negocio centralizadas (PL/SQL/triggers).
- MongoDB optimiza consultas de lectura/historial (snapshot del momento del arriendo), evita joins costosos en vistas operativas y permite evolución flexible (arrays de pagos/auditoría embebidos).
- En conjunto: patrón híbrido (OLTP/reglas en Oracle + consulta documental/analítica en MongoDB).

## m) Índices y vista MongoDB
Índices (`01_creacion.js`):
- `clientes`: `documento.numero` (único), `perfil.tipo_cliente.codigo`, `estadisticas.categoria`, texto `nombre.completo`.
- `camiones`: `tipo.codigo`, `estado`, `tarifas.valor_dia`.
- `arriendos`: `{camion._id, fecha_inicio}`, `{cliente._id, fecha_inicio}`, `{estado, fecha_inicio}`, `{fecha_inicio}`.
- `tipos_camion`: `nombre`.

Vista (`04_consultas_agregacion.js`): `vw_resumen_flota` (resumen de flota con cantidad de arriendos e ingresos de finalizados).

## n) Consultas/Agregaciones MongoDB (evidencia analítica)
`04_consultas_agregacion.js` implementa:
1. Ingresos por tipo de camión (`$match/$group/$sort`).
2. Top 5 clientes por ingresos.
3. Ingresos mensuales (2025-2026) con `$dateToString`.
4. Ocupación de flota 2026 (días arrendados, % ocupación, `$lookup` a camiones).
5. Clientes por categoría.
6. Pagos por medio (`$unwind pagos` + `$group`).
7. Arriendos recientes con datos actuales del cliente (`$lookup`).
8. Flota sin arriendos registrados.
9. Tablero resumen con `$facet`.
10. Creación/consulta de vista `vw_resumen_flota`.
11. Evidencia de uso de índice con `explain("executionStats")`.

## o) CRUD MongoDB (evidencia)
`03_crud.js` y `03_crud_operaciones.js` demuestran:
- **CREATE:** `insertOne` (arriendo `_id: 999`, válido por `$jsonSchema`).
- **READ:** `find` (filtro por estado, ej. `EN_CURSO`) y `aggregate` (ingresos/conteo por estado).
- **UPDATE:** `updateOne` con `$set` (estado/costos/fecha) y `$push` (`pagos`, `auditoria`).
- **DELETE:** `deleteOne` por `_id`.

La API expone estas operaciones en `/api/nosql/*` y el frontend permite ejecutarlas en vivo.

## p) Conclusiones
- Se cumplió un modelo **híbrido**: Oracle para integridad transaccional y lógica PL/SQL (funciones, procedimientos, packages, triggers, auditoría); MongoDB para flexibilidad documental y analítica.
- La lógica PL/SQL solicitada está implementada con objetos nombrados y reutilizables (`RECORD`, `VARRAY`, cursores anidados, excepciones, funciones/procedimientos/packages).
- La capa API/Frontend evidencia integración real: consultas SQL/PL-SQL (incluyendo `DBMS_OUTPUT`) y CRUD NoSQL con medición de latencia.
- El diseño documental de MongoDB (snapshots + arreglos embebidos) complementa al modelo relacional y responde a necesidades de historial/consulta rápida del negocio Truck Rental.
