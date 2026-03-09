/**
 * Dashboard Page
 */

import React, { useState } from 'react';
import Header from '../components/layout/Header';
import { DashboardStats } from '../components/dashboard/StatsCard';
import {
  CompletionProgress,
  UpcomingDeadlines,
  PriorityChart,
  RecentActivity
} from '../components/dashboard/DashboardWidgets';
import TaskModal from '../components/tasks/TaskModal';
import { useAnalytics } from '../hooks/useAnalytics';
import { useTasks } from '../hooks/useTasks';
import { useAuth } from '../context/AuthContext';

const DashboardPage = () => {
  const { user } = useAuth();
  const { stats, loading } = useAnalytics();
  const { createTask } = useTasks();
  const [showModal, setShowModal] = useState(false);

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const firstName = user?.name?.split(' ')[0] || 'there';

  return (
    <div className="flex-1 overflow-y-auto">
      <Header
        title={`${greeting()}, ${firstName}! 👋`}
        subtitle={`${new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}`}
        onCreateTask={() => setShowModal(true)}
      />

      <div className="p-6 space-y-6 max-w-7xl mx-auto">
        {/* Stats overview */}
        <DashboardStats stats={stats} loading={loading} />

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Completion progress - takes 1 col */}
          <CompletionProgress stats={stats} />

          {/* Upcoming deadlines - takes 1 col */}
          <UpcomingDeadlines tasks={stats?.dueSoon || []} />

          {/* Priority chart - takes 1 col */}
          <PriorityChart data={stats?.priorityBreakdown} />
        </div>

        {/* Second row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RecentActivity tasks={stats?.recentActivity || []} />

          {/* Category breakdown */}
          <div className="card p-6">
            <h3 className="font-bold text-slate-900 dark:text-white mb-4">Category Overview</h3>
            {stats?.categoryBreakdown?.length > 0 ? (
              <div className="space-y-3">
                {stats.categoryBreakdown.slice(0, 6).map(cat => {
                  const completionPct = cat.total > 0 ? Math.round((cat.completed / cat.total) * 100) : 0;
                  const catColors = {
                    academic: '#3b82f6', administrative: '#8b5cf6', events: '#ec4899',
                    'student-support': '#14b8a6', personal: '#6366f1', work: '#f59e0b',
                    school: '#10b981', other: '#6b7280'
                  };
                  const color = catColors[cat._id] || '#6b7280';
                  return (
                    <div key={cat._id}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-300 capitalize">
                          {cat._id.replace('-', ' ')}
                        </span>
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          {cat.completed}/{cat.total} tasks
                        </span>
                      </div>
                      <div className="h-2 bg-slate-100 dark:bg-dark-500 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-700"
                          style={{ width: `${completionPct}%`, backgroundColor: color }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-slate-500 dark:text-slate-400 text-center py-6">No data yet. Create some tasks!</p>
            )}
          </div>
        </div>
      </div>

      {/* Task creation modal */}
      <TaskModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={createTask}
      />
    </div>
  );
};

export default DashboardPage;
