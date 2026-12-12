const BASE = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/$/, '');

async function request(path, options = {}) {
  const start = performance.now();
  let res;
  try {
    res = await fetch(`${BASE}${path}`, {
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      ...options,
    });
  } catch (err) {
    const ms = Math.round(performance.now() - start);
    return { ok: false, ms, error: `No se pudo conectar a la API (${BASE}). ${err.message}`, networkError: true };
  }
  const ms = Math.round(performance.now() - start);
  let data;
  try {
    data = await res.json();
  } catch {
    data = { ok: false, error: 'Respuesta no JSON del servidor' };
  }
  return { ...data, _httpStatus: res.status, _clientMs: ms };
}

export const api = {
  base: BASE,
  status: () => request('/api/status'),
  sqlFlota: () => request('/api/sql/flota'),
  sqlClientesCategorias: () => request('/api/sql/clientes-categorias'),
  sqlAuditoria: () => request('/api/sql/auditoria'),
  sqlEjecutarReporte: (payload) =>
    request('/api/sql/ejecutar-reporte', { method: 'POST', body: JSON.stringify(payload) }),

  nosqlArriendos: (params = {}) => {
    const q = new URLSearchParams();
    if (params.run) q.set('run', params.run);
    if (params.patente) q.set('patente', params.patente);
    if (params.estado) q.set('estado', params.estado);
    const qs = q.toString();
    return request(`/api/nosql/arriendos${qs ? `?${qs}` : ''}`);
  },
  nosqlEstadisticas: () => request('/api/nosql/estadisticas'),
  nosqlCrearArriendo: (doc) =>
    request('/api/nosql/arriendos', { method: 'POST', body: JSON.stringify(doc) }),
  nosqlFinalizar: (id, payload = {}) =>
    request(`/api/nosql/arriendos/${id}/finalizar`, { method: 'PATCH', body: JSON.stringify(payload) }),
  nosqlEliminar: (id) => request(`/api/nosql/arriendos/${id}`, { method: 'DELETE' }),
};
