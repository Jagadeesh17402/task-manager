/**
 * Stats Cards for Dashboard
 */

import React from 'react';
import { TrendingUp, CheckCircle2, Clock, AlertTriangle, Target, Zap } from 'lucide-react';

const StatsCard = ({ title, value, subtitle, icon: Icon, color, trend }) => (
  <div className="card p-5 flex items-start gap-4">
    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${color}`}>
      <Icon size={22} className="text-white" />
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
      <p className="text-3xl font-bold text-slate-900 dark:text-white mt-0.5">{value}</p>
      {subtitle && (
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{subtitle}</p>
      )}
      {trend !== undefined && (
        <div className={`flex items-center gap-1 mt-1 text-xs font-medium ${trend >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
          <TrendingUp size={11} className={trend < 0 ? 'rotate-180' : ''} />
          {Math.abs(trend)}% from last week
        </div>
      )}
    </div>
  </div>
);

export const DashboardStats = ({ stats, loading }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="card p-5 h-28 animate-pulse bg-slate-100 dark:bg-dark-600" />
        ))}
      </div>
    );
  }

  if (!stats) return null;

  const { overview } = stats;
  const completionRate = overview?.completionRate || 0;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <StatsCard
        title="Total Tasks"
        value={overview?.total || 0}
        subtitle={`${overview?.inProgress || 0} in progress`}
        icon={Target}
        color="bg-gradient-to-br from-primary-500 to-primary-600"
      />
      <StatsCard
        title="Completed"
        value={overview?.completed || 0}
        subtitle={`${completionRate}% completion rate`}
        icon={CheckCircle2}
        color="bg-gradient-to-br from-emerald-500 to-emerald-600"
      />
      <StatsCard
        title="Pending"
        value={overview?.todo || 0}
        subtitle={`${overview?.inProgress || 0} in progress`}
        icon={Clock}
        color="bg-gradient-to-br from-amber-500 to-amber-600"
      />
      <StatsCard
        title="Overdue"
        value={overview?.overdue || 0}
        subtitle={`${overview?.completedToday || 0} done today`}
        icon={AlertTriangle}
        color={overview?.overdue > 0 ? "bg-gradient-to-br from-red-500 to-red-600" : "bg-gradient-to-br from-slate-400 to-slate-500"}
      />
    </div>
  );
};

export default StatsCard;
