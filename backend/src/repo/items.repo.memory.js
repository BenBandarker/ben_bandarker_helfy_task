let items = []; let idSeq = 1;

function match(item, { q, status }) {
  if (status && item.status !== status) return false;
  if (q && !(item.title.toLowerCase().includes(q.toLowerCase()) || (item.description||'').toLowerCase().includes(q.toLowerCase()))) return false;
  return true;
}

async function list(filters = {}) { return items.filter(i => match(i, filters)); }
async function create(data) {
  const now = new Date().toISOString();
  const item = { id: String(idSeq++), title: data.title, description: data.description || '', done: !!data.done, status: data.status || 'todo', tags: Array.isArray(data.tags) ? data.tags : [], createdAt: now, updatedAt: now };
  items.push(item); return item;
}
async function update(id, patch) {
  const idx = items.findIndex(i => i.id === String(id));
  if (idx === -1) { const e = new Error('Not found'); e.status = 404; throw e; }
  items[idx] = { ...items[idx], ...patch, updatedAt: new Date().toISOString() };
  return items[idx];
}
async function remove(id) {
  const idx = items.findIndex(i => i.id === String(id));
  if (idx === -1) { const e = new Error('Not found'); e.status = 404; throw e; }
  const [deleted] = items.splice(idx, 1);
  return deleted;
}
module.exports = { list, create, update, remove };
