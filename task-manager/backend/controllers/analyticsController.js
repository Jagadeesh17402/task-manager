/**
 * Analytics Controller
 * Dashboard statistics and insights
 */

const Task = require('../models/Task');

// ─── @route   GET /api/analytics/dashboard ────────────────────────────────────
const getDashboardStats = async (req, res) => {
  try {
    const userId = req.user.id;
    const now = new Date();
    const startOfToday = new Date(now.setHours(0, 0, 0, 0));
    const endOfWeek = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    const [
      totalTasks,
      completedTasks,
      inProgressTasks,
      todoTasks,
      overdueTasks,
      dueSoonTasks,
      todayCompletedTasks,
      priorityBreakdown,
      categoryBreakdown,
      recentActivity,
      completionTrend
    ] = await Promise.all([
      // Total active tasks
      Task.countDocuments({ user: userId, isArchived: false }),

      // Completed tasks
      Task.countDocuments({ user: userId, status: 'completed', isArchived: false }),

      // In-progress tasks
      Task.countDocuments({ user: userId, status: 'in-progress', isArchived: false }),

      // Todo tasks
      Task.countDocuments({ user: userId, status: 'todo', isArchived: false }),

      // Overdue tasks
      Task.countDocuments({
        user: userId,
        status: { $ne: 'completed' },
        dueDate: { $lt: new Date() },
        isArchived: false
      }),

      // Due in next 7 days
      Task.find({
        user: userId,
        status: { $ne: 'completed' },
        dueDate: { $gte: new Date(), $lte: endOfWeek },
        isArchived: false
      })
        .sort({ dueDate: 1 })
        .limit(5)
        .select('title dueDate priority category'),

      // Completed today
      Task.countDocuments({
        user: userId,
        status: 'completed',
        completedAt: { $gte: startOfToday }
      }),

      // Priority breakdown
      Task.aggregate([
        { $match: { user: req.user._id, isArchived: false, status: { $ne: 'completed' } } },
        { $group: { _id: '$priority', count: { $sum: 1 } } }
      ]),

      // Category breakdown
      Task.aggregate([
        { $match: { user: req.user._id, isArchived: false } },
        { $group: { _id: '$category', total: { $sum: 1 }, completed: { $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] } } } }
      ]),

      // Recent 5 tasks
      Task.find({ user: userId, isArchived: false })
        .sort({ updatedAt: -1 })
        .limit(5)
        .select('title status priority dueDate updatedAt'),

      // Last 7 days completion trend
      Task.aggregate([
        {
          $match: {
            user: req.user._id,
            status: 'completed',
            completedAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }
          }
        },
        {
          $group: {
            _id: { $dateToString: { format: '%Y-%m-%d', date: '$completedAt' } },
            count: { $sum: 1 }
          }
        },
        { $sort: { _id: 1 } }
      ])
    ]);

    const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    res.json({
      success: true,
      stats: {
        overview: {
          total: totalTasks,
          completed: completedTasks,
          inProgress: inProgressTasks,
          todo: todoTasks,
          overdue: overdueTasks,
          completedToday: todayCompletedTasks,
          completionRate
        },
        dueSoon: dueSoonTasks,
        priorityBreakdown: priorityBreakdown.reduce((acc, item) => {
          acc[item._id] = item.count;
          return acc;
        }, { low: 0, medium: 0, high: 0 }),
        categoryBreakdown,
        recentActivity,
        completionTrend
      }
    });

  } catch (error) {
    console.error('Analytics error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch analytics.' });
  }
};

module.exports = { getDashboardStats };
