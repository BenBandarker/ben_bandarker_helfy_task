const svc = require('../services/items.service');
const { ok, created } = require('../utils/http');

async function list(req, res, next) {
  try { return ok(res, await svc.list(req.query)); } catch (e) { next(e); }
}
async function create(req, res, next) {
  try { return created(res, await svc.create(req.body)); } catch (e) { next(e); }
}
async function update(req, res, next) {
  try { return ok(res, await svc.update(req.params.id, req.body)); } catch (e) { next(e); }
}
async function remove(req, res, next) {
  try { return ok(res, await svc.remove(req.params.id)); } catch (e) { next(e); }
}

module.exports = { list, create, update, remove };
