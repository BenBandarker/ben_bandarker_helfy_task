
import { Router } from 'express';
import taskController from '../controllers/taskController.js';

const router = Router();

// GET /api/tasks - Get all tasks
router.get('/', taskController.getAll);

// POST /api/tasks - Create a new task
router.post('/', taskController.create);

// PUT /api/tasks/:id - Update a task
router.put('/:id', taskController.update);

// DELETE /api/tasks/:id - Delete a task
router.delete('/:id', taskController.remove);

// PATCH /api/tasks/:id/toggle - Toggle completion
router.patch('/:id/toggle', taskController.toggleComplete);

export default router;
