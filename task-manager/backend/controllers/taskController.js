/**
 * Task Controller
 * Full CRUD operations + filtering, search, drag & drop ordering
 */

const { validationResult } = require('express-validator');
const Task = require('../models/Task');

// ─── @route   GET /api/tasks ───────────────────────────────────────────────────
const getTasks = async (req, res) => {
  try {
    const {
      status, priority, category, search,
      sortBy = 'createdAt', sortOrder = 'desc',
      page = 1, limit = 50, archived = 'false'
    } = req.query;

    // Build filter query
    const filter = {
      user: req.user.id,
      isArchived: archived === 'true'
    };

    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (category) filter.category = category;

    // Text search across title, description, tags
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'asc' ? 1 : -1;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [tasks, total] = await Promise.all([
      Task.find(filter)
        .sort(sortOptions)
        .skip(skip)
        .limit(parseInt(limit))
        .lean({ virtuals: true }),
      Task.countDocuments(filter)
    ]);

    res.json({
      success: true,
      tasks,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / parseInt(limit))
      }
    });

  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch tasks.' });
  }
};

// ─── @route   POST /api/tasks ──────────────────────────────────────────────────
const createTask = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { title, description, priority, category, dueDate, tags, status, reminder } = req.body;

    // Get max columnOrder for positioning
    const lastTask = await Task.findOne({ user: req.user.id }).sort({ columnOrder: -1 });
    const columnOrder = lastTask ? lastTask.columnOrder + 1 : 0;

    const task = await Task.create({
      title,
      description,
      priority,
      category,
      status: status || 'todo',
      dueDate: dueDate || null,
      tags: tags || [],
      reminder: reminder || { enabled: false },
      columnOrder,
      user: req.user.id,
      activityLog: [{ action: 'created', description: `Task "${title}" was created` }]
    });

    res.status(201).json({ success: true, message: 'Task created successfully!', task });

  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({ success: false, message: 'Failed to create task.' });
  }
};

// ─── @route   PUT /api/tasks/:id ──────────────────────────────────────────────
const updateTask = async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user.id });

    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found.' });
    }

    const allowedUpdates = ['title', 'description', 'priority', 'category', 'status', 'dueDate', 'tags', 'reminder', 'columnOrder'];
    const updates = {};
    const activityEntries = [];

    allowedUpdates.forEach(field => {
      if (req.body[field] !== undefined) {
        // Track meaningful changes for activity log
        if (field === 'status' && req.body.status !== task.status) {
          const action = req.body.status === 'completed' ? 'completed' : 'updated';
          activityEntries.push({ action, description: `Status changed from "${task.status}" to "${req.body.status}"` });
        } else if (field === 'priority' && req.body.priority !== task.priority) {
          activityEntries.push({ action: 'priority_changed', description: `Priority changed from "${task.priority}" to "${req.body.priority}"` });
        } else if (field === 'dueDate') {
          activityEntries.push({ action: 'due_date_changed', description: `Due date updated` });
        }
        updates[field] = req.body[field];
      }
    });

    if (activityEntries.length > 0) {
      updates.$push = { activityLog: { $each: activityEntries } };
    }

    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      updates.$push ? { ...updates, $push: updates.$push } : updates,
      { new: true, runValidators: true }
    ).lean({ virtuals: true });

    res.json({ success: true, message: 'Task updated successfully!', task: updatedTask });

  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({ success: false, message: 'Failed to update task.' });
  }
};

// ─── @route   DELETE /api/tasks/:id ───────────────────────────────────────────
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user.id });

    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found.' });
    }

    res.json({ success: true, message: 'Task deleted successfully.' });

  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to delete task.' });
  }
};

// ─── @route   PATCH /api/tasks/:id/toggle ─────────────────────────────────────
const toggleComplete = async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user.id });

    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found.' });
    }

    task.status = task.status === 'completed' ? 'todo' : 'completed';
    task.activityLog.push({
      action: task.status === 'completed' ? 'completed' : 'reopened',
      description: task.status === 'completed' ? 'Task marked as completed' : 'Task reopened'
    });

    await task.save();

    res.json({ success: true, task });

  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to toggle task.' });
  }
};

// ─── @route   PATCH /api/tasks/reorder ────────────────────────────────────────
const reorderTasks = async (req, res) => {
  try {
    const { tasks } = req.body; // Array of { id, columnOrder, status }

    const bulkOps = tasks.map(({ id, columnOrder, status }) => ({
      updateOne: {
        filter: { _id: id, user: req.user.id },
        update: { columnOrder, ...(status && { status }) }
      }
    }));

    await Task.bulkWrite(bulkOps);

    res.json({ success: true, message: 'Tasks reordered successfully.' });

  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to reorder tasks.' });
  }
};

// ─── @route   GET /api/tasks/export ───────────────────────────────────────────
const exportTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id, isArchived: false })
      .select('title description status priority category dueDate tags completedAt createdAt')
      .sort({ createdAt: -1 });

    // Convert to CSV
    const headers = ['Title', 'Description', 'Status', 'Priority', 'Category', 'Due Date', 'Tags', 'Completed At', 'Created At'];
    const csvRows = [headers.join(',')];

    tasks.forEach(task => {
      const row = [
        `"${task.title.replace(/"/g, '""')}"`,
        `"${(task.description || '').replace(/"/g, '""')}"`,
        task.status,
        task.priority,
        task.category,
        task.dueDate ? new Date(task.dueDate).toLocaleDateString() : '',
        `"${(task.tags || []).join(', ')}"`,
        task.completedAt ? new Date(task.completedAt).toLocaleDateString() : '',
        new Date(task.createdAt).toLocaleDateString()
      ];
      csvRows.push(row.join(','));
    });

    const csv = csvRows.join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename=taskflow-export-${Date.now()}.csv`);
    res.send(csv);

  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to export tasks.' });
  }
};

module.exports = { getTasks, createTask, updateTask, deleteTask, toggleComplete, reorderTasks, exportTasks };
