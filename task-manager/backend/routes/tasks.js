/**
 * Task Routes
 */

const express = require('express');
const { body } = require('express-validator');
const {
  getTasks, createTask, updateTask, deleteTask,
  toggleComplete, reorderTasks, exportTasks
} = require('../controllers/taskController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// All routes are protected
router.use(protect);

const taskValidation = [
  body('title').trim().notEmpty().withMessage('Task title is required').isLength({ max: 200 }),
  body('priority').optional().isIn(['low', 'medium', 'high']).withMessage('Invalid priority'),
  body('category').optional().isIn(['personal', 'work', 'school', 'academic', 'administrative', 'events', 'student-support', 'health', 'finance', 'other']),
  body('status').optional().isIn(['todo', 'in-progress', 'completed']),
  body('dueDate').optional().isISO8601().withMessage('Invalid date format')
];

router.get('/', getTasks);
router.get('/export', exportTasks);
router.post('/', taskValidation, createTask);
router.put('/reorder', reorderTasks);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);
router.patch('/:id/toggle', toggleComplete);

module.exports = router;
