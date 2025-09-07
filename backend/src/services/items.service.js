const repo = require('../repo');

async function list(filters) { return repo.list(filters); }
async function create(data) { return repo.create(data); }
async function update(id, patch) { return repo.update(id, patch); }
async function remove(id) { return repo.remove(id); }

module.exports = { list, create, update, remove };
