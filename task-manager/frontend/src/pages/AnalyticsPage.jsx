/**
 * Analytics Page - detailed charts and insights
 */

import React from 'react';
import Header from '../components/layout/Header';
import { useAnalytics } from '../hooks/useAnalytics';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend
} from 'recharts';
import { getCategoryInfo } from '../utils/constants';
import { RefreshCw } from 'lucide-react';

const COLORS = ['#0ea5e9', '#7c3aed', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#14b8a6', '#84cc16'];

const AnalyticsPage = () => {
  const { stats, loading, refetch } = useAnalytics();

  const completionTrendData = stats?.completionTrend?.map(item => ({
    date: new Date(item._id).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
    completed: item.count
  })) || [];

  const categoryData = stats?.categoryBreakdown?.map(cat => ({
    name: cat._id.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase()),
    total: cat.total,
    completed: cat.completed,
    pending: cat.total - cat.completed
  })) || [];

  const priorityData = [
    { name: 'High', value: stats?.priorityBreakdown?.high || 0, color: '#ef4444' },
    { name: 'Medium', value: stats?.priorityBreakdown?.medium || 0, color: '#f59e0b' },
    { name: 'Low', value: stats?.priorityBreakdown?.low || 0, color: '#10b981' }
  ].filter(d => d.value > 0);

  const tooltipStyle = {
    contentStyle: {
      background: 'var(--bg-card)',
      border: '1px solid var(--border-color)',
      borderRadius: '12px',
      fontSize: '13px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.15)'
    }
  };

  return (
    <div className="flex-1 overflow-y-auto">
      <Header
        title="Analytics"
        subtitle="Insights into your productivity and task patterns"
      />

      <div className="p-6 max-w-7xl mx-auto space-y-6">
        {/* Refresh button */}
        <div className="flex justify-end">
          <button onClick={refetch} className="btn-secondary text-sm">
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            Refresh
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="card h-72 animate-pulse bg-slate-100 dark:bg-dark-600" />
            ))}
          </div>
        ) : (
          <>
            {/* Row 1: Completion trend + Priority donut */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* 7-day completion trend */}
              <div className="card p-6 lg:col-span-2">
                <h3 className="font-bold text-slate-900 dark:text-white mb-5">7-Day Completion Trend</h3>
                {completionTrendData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={220}>
                    <LineChart data={completionTrendData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                      <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                      <Tooltip {...tooltipStyle} />
                      <Line
                        type="monotone" dataKey="completed" stroke="#0ea5e9"
                        strokeWidth={2.5} dot={{ r: 5, fill: '#0ea5e9' }}
                        activeDot={{ r: 7 }}
                        name="Tasks Completed"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-48 flex items-center justify-center">
                    <p className="text-slate-400 text-sm">Complete some tasks to see your trend!</p>
                  </div>
                )}
              </div>

              {/* Priority donut */}
              <div className="card p-6">
                <h3 className="font-bold text-slate-900 dark:text-white mb-5">Active Tasks by Priority</h3>
                {priorityData.length > 0 ? (
                  <>
                    <ResponsiveContainer width="100%" height={160}>
                      <PieChart>
                        <Pie
                          data={priorityData} cx="50%" cy="50%" innerRadius={50} outerRadius={75}
                          paddingAngle={3} dataKey="value"
                        >
                          {priorityData.map((entry, index) => (
                            <Cell key={index} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip {...tooltipStyle} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="flex flex-col gap-2 mt-3">
                      {priorityData.map(({ name, value, color }) => (
                        <div key={name} className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
                            <span className="text-slate-600 dark:text-slate-400">{name}</span>
                          </div>
                          <span className="font-bold text-slate-800 dark:text-slate-200">{value}</span>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="h-48 flex items-center justify-center">
                    <p className="text-slate-400 text-sm">No active tasks</p>
                  </div>
                )}
              </div>
            </div>

            {/* Row 2: Category breakdown bar chart */}
            <div className="card p-6">
              <h3 className="font-bold text-slate-900 dark:text-white mb-5">Tasks by Category</h3>
              {categoryData.length > 0 ? (
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={categoryData} barGap={4}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                    <Tooltip {...tooltipStyle} />
                    <Legend wrapperStyle={{ fontSize: '13px', marginTop: '12px' }} />
                    <Bar dataKey="completed" name="Completed" fill="#10b981" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="pending" name="Pending" fill="#e2e8f0" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-48 flex items-center justify-center">
                  <p className="text-slate-400 text-sm">No category data available</p>
                </div>
              )}
            </div>

            {/* Row 3: Stats summary cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  label: 'Completion Rate',
                  value: `${stats?.overview?.completionRate || 0}%`,
                  sub: 'Overall',
                  color: 'text-emerald-600 dark:text-emerald-400'
                },
                {
                  label: 'Avg Daily',
                  value: completionTrendData.length > 0
                    ? Math.round(completionTrendData.reduce((s, d) => s + d.completed, 0) / completionTrendData.length)
                    : 0,
                  sub: 'Tasks/day (7d)',
                  color: 'text-primary-600 dark:text-primary-400'
                },
                {
                  label: 'Most Active',
                  value: categoryData.sort((a, b) => b.total - a.total)[0]?.name?.split(' ')[0] || '—',
                  sub: 'Category',
                  color: 'text-purple-600 dark:text-purple-400'
                },
                {
                  label: 'Overdue',
                  value: stats?.overview?.overdue || 0,
                  sub: 'Need attention',
                  color: 'text-red-600 dark:text-red-400'
                }
              ].map(({ label, value, sub, color }) => (
                <div key={label} className="card p-5 text-center">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">{label}</p>
                  <p className={`text-3xl font-bold mt-1 ${color}`}>{value}</p>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{sub}</p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AnalyticsPage;
