/**
 * Dashboard Sub-components
 * - CompletionProgress
 * - UpcomingDeadlines
 * - PriorityChart
 * - RecentActivity
 */

import React from 'react';
import { Clock, CheckCircle2, AlertTriangle, TrendingUp } from 'lucide-react';
import { getCategoryInfo, getPriorityInfo, formatDate } from '../../utils/constants';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

// ─── Completion Progress ──────────────────────────────────────────────────────
export const CompletionProgress = ({ stats }) => {
  const rate = stats?.overview?.completionRate || 0;
  const completed = stats?.overview?.completed || 0;
  const total = stats?.overview?.total || 0;

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-slate-900 dark:text-white">Completion Progress</h3>
        <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">{rate}%</span>
      </div>

      {/* Progress bar */}
      <div className="h-3 bg-slate-100 dark:bg-dark-500 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-primary-500 to-emerald-500 rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${rate}%` }}
        />
      </div>

      <div className="flex justify-between mt-2 text-xs text-slate-500 dark:text-slate-400">
        <span>{completed} completed</span>
        <span>{total - completed} remaining</span>
      </div>

      {/* Mini stats */}
      <div className="grid grid-cols-3 gap-3 mt-5">
        {[
          { label: 'To Do', value: stats?.overview?.todo || 0, color: 'text-slate-500', bg: 'bg-slate-100 dark:bg-dark-500' },
          { label: 'In Progress', value: stats?.overview?.inProgress || 0, color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-950' },
          { label: 'Done', value: stats?.overview?.completed || 0, color: 'text-emerald-500', bg: 'bg-emerald-100 dark:bg-emerald-950' }
        ].map(({ label, value, color, bg }) => (
          <div key={label} className={`${bg} rounded-xl p-3 text-center`}>
            <p className={`text-xl font-bold ${color}`}>{value}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── Upcoming Deadlines ───────────────────────────────────────────────────────
export const UpcomingDeadlines = ({ tasks = [] }) => {
  return (
    <div className="card p-6">
      <div className="flex items-center gap-2 mb-4">
        <Clock size={16} className="text-amber-500" />
        <h3 className="font-bold text-slate-900 dark:text-white">Upcoming Deadlines</h3>
      </div>

      {tasks.length === 0 ? (
        <div className="text-center py-6">
          <CheckCircle2 size={32} className="mx-auto text-emerald-400 mb-2" />
          <p className="text-sm text-slate-500 dark:text-slate-400">No upcoming deadlines 🎉</p>
        </div>
      ) : (
        <div className="space-y-3">
          {tasks.map(task => {
            const cat = getCategoryInfo(task.category);
            const pri = getPriorityInfo(task.priority);
            const dateInfo = formatDate(task.dueDate);
            return (
              <div key={task._id} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-dark-600">
                <span className="text-lg flex-shrink-0">{cat.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">{task.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`text-xs font-medium ${pri.color}`}>{task.priority}</span>
                    <span className="text-slate-300 dark:text-slate-600">·</span>
                    {dateInfo && (
                      <span className={`text-xs font-medium ${dateInfo.overdue ? 'text-red-500' : 'text-amber-500'}`}>
                        {dateInfo.text}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

// ─── Priority Breakdown Chart ─────────────────────────────────────────────────
export const PriorityChart = ({ data }) => {
  const chartData = [
    { name: 'High', value: data?.high || 0, color: '#ef4444' },
    { name: 'Medium', value: data?.medium || 0, color: '#f59e0b' },
    { name: 'Low', value: data?.low || 0, color: '#10b981' }
  ];

  return (
    <div className="card p-6">
      <div className="flex items-center gap-2 mb-5">
        <TrendingUp size={16} className="text-primary-500" />
        <h3 className="font-bold text-slate-900 dark:text-white">Priority Breakdown</h3>
      </div>
      <ResponsiveContainer width="100%" height={160}>
        <BarChart data={chartData} barSize={32}>
          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
          <YAxis hide />
          <Tooltip
            contentStyle={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              borderRadius: '12px',
              fontSize: '13px'
            }}
          />
          <Bar dataKey="value" radius={[6, 6, 0, 0]}>
            {chartData.map((entry, index) => (
              <Cell key={index} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="flex justify-between mt-2">
        {chartData.map(({ name, value, color }) => (
          <div key={name} className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
            <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: color }} />
            {name}: <strong className="text-slate-800 dark:text-slate-200">{value}</strong>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── Recent Activity ──────────────────────────────────────────────────────────
export const RecentActivity = ({ tasks = [] }) => {
  return (
    <div className="card p-6">
      <h3 className="font-bold text-slate-900 dark:text-white mb-4">Recent Activity</h3>
      {tasks.length === 0 ? (
        <p className="text-sm text-slate-500 text-center py-4">No recent activity</p>
      ) : (
        <div className="space-y-3">
          {tasks.map(task => {
            const cat = getCategoryInfo(task.category);
            const statusColors = {
              'completed': 'text-emerald-500',
              'in-progress': 'text-blue-500',
              'todo': 'text-slate-400'
            };
            return (
              <div key={task._id} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center bg-slate-100 dark:bg-dark-500 text-sm flex-shrink-0">
                  {cat.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium truncate ${task.status === 'completed' ? 'line-through text-slate-400' : 'text-slate-800 dark:text-slate-200'}`}>
                    {task.title}
                  </p>
                  <p className={`text-xs font-medium capitalize ${statusColors[task.status]}`}>{task.status.replace('-', ' ')}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
