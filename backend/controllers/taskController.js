import TaskService from '../services/taskService.js';

async function getAll(req, res, next) {
  try {
    const tasks = await TaskService.getAll();
    return res.status(200).json(tasks);
  } catch (err) {
    next(err);
  }
}

async function create(req, res, next) {
  try {
    const task = await TaskService.create(req.body);
    return res.status(201).json(task);
  } catch (err) {
    next(err);
  }
}

async function update(req, res, next) {
  try {
    const id = parseInt(req.params.id);
    const updates = req.body;
    const updatedTask = await TaskService.update(id, updates);
    return res.status(200).json(updatedTask);
  } catch (err) {
    next(err);
  }
}

async function remove(req, res, next) {
  try {
    const id = parseInt(req.params.id);
    await TaskService.remove(id);
    return res.status(204).send();
  } catch (err) {
    next(err);
  }
}

async function toggleComplete(req, res, next) {
  try {
    const id = parseInt(req.params.id);
    const updatedTask = await TaskService.toggle(id);
    return res.status(200).json(updatedTask);
  } catch (err) {
    next(err);
  }
}

export default {
  getAll,
  create,
  update,
  remove,
  toggleComplete,
};
