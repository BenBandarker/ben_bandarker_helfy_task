/** 
 * @typedef {Object} Task
 * @property {number} id
 * @property {string} title
 * @property {string} description
 * @property {boolean} completed
 * @property {Date} createdAt
 * @property {'low'|'medium'|'high'} priority
 */

const PRIORITIES = ['low', 'medium', 'high'];
const tasks = []; 
let nextId = 1;   

const badRequest = (message) => {
  const error = new Error(message);
  error.statusCode = 400;
  return error;
};

const notFound = (message) => {
  const error = new Error(message);
  error.statusCode = 404;
  return error;
}

async function getAll() {
  return tasks;
}

async function create(taskData) {
  if (!validateTitle(taskData.title)) {
    throw badRequest('Invalid title');
  }
  if (!validatePriority(taskData.priority)) {
    throw badRequest('Invalid priority');
  }

  const newTask = {
    id: nextId++,
    title: taskData.title,
    description: taskData.description || '',
    completed: false,
    createdAt: new Date(),
    priority: taskData.priority,
  };
  tasks.push(newTask);
  return newTask;
}

async function update(id, updates) {
  const task = tasks.find(t => t.id === id);
  if (!task) {
    throw notFound('Task not found, Make sure the ID is correct');
  }

  if (updates.title !== undefined) {
    if (!validateTitle(updates.title)) {

      throw badRequest('Invalid title');
    }
    task.title = updates.title;
  }
  if (updates.description !== undefined) {
    task.description = updates.description;
  }
  if(updates.completed !== undefined) {
    if (!validateCompleted(updates.completed)) {
      throw badRequest('Invalid completed status');
    }
    task.completed = updates.completed;
  }
  if (updates.priority !== undefined) {
    if (!validatePriority(updates.priority)) {
      throw badRequest('Invalid priority');
    }
    task.priority = updates.priority;
  }
  return task;
}

async function toggle(id) {
  const task = tasks.find(t => t.id === id);
  if (!task) {
    throw notFound('Task not found');
  }
  task.completed = !task.completed;
  return task;
}

async function remove(id) {
  const taskIndex = tasks.findIndex(t => t.id === id);
  if (taskIndex === -1) {
    throw notFound('Task not found, Make sure the ID is correct');
  }
  tasks.splice(taskIndex, 1);
}

function validateCompleted(completed) {
  return typeof completed === 'boolean';
}

function validatePriority(priority) {
  return PRIORITIES.includes(priority);
}

function validateTitle(title) {
  return typeof title === 'string' && title.trim().length > 0;
}

export default {
  getAll,
  create,
  update,
  toggle,
  remove,
};

