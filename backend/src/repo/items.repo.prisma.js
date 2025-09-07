const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

function buildWhere(filters = {}) {
  const where = {};
  const and = [];
  if (filters.status) and.push({ status: filters.status });
  if (filters.q) {
    const q = filters.q;
    and.push({ OR: [{ title: { contains: q, mode: 'insensitive' } }, { description: { contains: q, mode: 'insensitive' } }] });
  }
  if (and.length) where.AND = and;
  return where;
}

async function list(filters = {}) {
  return prisma.task.findMany({ where: buildWhere(filters), orderBy: { createdAt: 'desc' } });
}
async function create(data) {
  const payload = {
    title: data.title,
    description: data.description || '',
    done: !!data.done,
    status: data.status || 'todo',
    tags: Array.isArray(data.tags) ? data.tags : [],
  };
  return prisma.task.create({ data: payload });
}
async function update(id, patch) {
  return prisma.task.update({
    where: { id: String(id) },
    data: {
      ...(patch.title !== undefined ? { title: patch.title } : {}),
      ...(patch.description !== undefined ? { description: patch.description } : {}),
      ...(patch.done !== undefined ? { done: !!patch.done } : {}),
      ...(patch.status !== undefined ? { status: patch.status } : {}),
      ...(patch.tags !== undefined ? { tags: Array.isArray(patch.tags) ? patch.tags : [] } : {}),
    },
  });
}
async function remove(id) {
  return prisma.task.delete({ where: { id: String(id) } });
}
module.exports = { list, create, update, remove };
