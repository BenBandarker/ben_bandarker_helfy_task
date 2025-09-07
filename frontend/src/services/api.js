
const BASE_URL = (typeof window !== 'undefined' && window.__API_BASE) || 'http://localhost:4000/api/tasks';

async function request(path = '', { method = 'GET', body } = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (res.status === 204) return null;
  const text = await res.text();
  const data = text ? safeJsonParse(text) : null;

  if (!res.ok) {
    const msg = data?.error ?? data?.message ?? `${res.status} ${res.statusText}`;
    const err = new Error(msg);
    err.status = res.status;
    err.payload = data;
    throw err;
  }
  return data;
}
function safeJsonParse(t) { try { return JSON.parse(t); } catch { return t; } }

export const Api = {
  getAll: () => {
    return request('');
  },
  create: (payload) => {
    return request('', { method: 'POST', body: payload });
  },
  update: (id, payload) => {
    return request(`/${id}`, { method: 'PUT', body: payload });
  },
  remove: (id) => {
    return request(`/${id}`, { method: 'DELETE' });
  },
  toggle: (id) => {
    return request(`/${id}/toggle`, { method: 'PATCH' });
  },
};
