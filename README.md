# Truck Rental — BDY1103 (Oracle + MongoDB + API + Frontend)

Solución híbrida para el caso **Truck Rental**:
- **Oracle SQL/PL-SQL**: scripts de modelo, datos y lógica (`ScriptFinal (1).sql`).
- **MongoDB**: creación/carga/consultas CRUD y agregaciones (`01_creacion.js`, `02_carga_datos.js`, `03_crud_operaciones.js`, etc.).
- **Backend**: API REST Node.js + Express (`/backend`).
- **Frontend**: React + Vite + Tailwind CSS v4 (`/frontend`).

## 1) Requisitos
- Node.js 18+ (recomendado 20+)
- MongoDB en `mongodb://localhost:27017` con BD `truck_rental` cargada
- Oracle (opcional para demo SQL/PL-SQL) en `localhost:1521/FREEPDB1` (modo Thin, sin Instant Client)

## 2) Levantar Backend (API)
```bash
cd backend
cp .env.example .env   # ajustar credenciales Oracle si corresponde
npm install
npm start
```
- API: `http://localhost:3000`
- Estado: `GET http://localhost:3000/api/status`
- La API tiene **fallback resiliente**: si Oracle no está disponible, no se cae (los endpoints SQL responden error controlado).

## 3) Levantar Frontend
En otra terminal:
```bash
cd frontend
npm install
npm run dev
```
- Frontend: `http://localhost:5173`
- Config API: `frontend/.env` (`VITE_API_URL=http://localhost:3000`)

## 4) Build del Frontend
```bash
cd frontend
npm run build
```

## 5) Script CRUD MongoDB (mongosh)
```bash
mongosh --file 03_crud_operaciones.js
```
Ejecuta CREATE/READ/UPDATE/DELETE sobre `truck_rental.arriendos` (incluye arriendo de prueba `_id: 999`).

## Endpoints principales
- SQL/PLSQL: `/api/status`, `/api/sql/flota`, `/api/sql/clientes-categorias`, `/api/sql/auditoria`, `/api/sql/ejecutar-reporte`
- NoSQL: `/api/nosql/arriendos`, `/api/nosql/estadisticas`, `POST/PATCH/DELETE /api/nosql/arriendos...`