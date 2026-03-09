/**
 * TaskFilters - Filter and sort tasks
 */

import React from 'react';
import { SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { PRIORITIES, STATUSES, CATEGORIES } from '../../utils/constants';

const TaskFilters = ({ filters, onChange }) => {
  const update = (key, value) => onChange({ ...filters, [key]: value });

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center gap-1.5 text-sm font-medium text-slate-500 dark:text-slate-400">
        <SlidersHorizontal size={14} />
        Filters:
      </div>

      {/* Status */}
      <select
        value={filters.status || ''}
        onChange={(e) => update('status', e.target.value)}
        className="text-sm px-3 py-1.5 rounded-xl border border-slate-200 dark:border-dark-500 bg-white dark:bg-dark-700 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
      >
        <option value="">All Status</option>
        {STATUSES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
      </select>

      {/* Priority */}
      <select
        value={filters.priority || ''}
        onChange={(e) => update('priority', e.target.value)}
        className="text-sm px-3 py-1.5 rounded-xl border border-slate-200 dark:border-dark-500 bg-white dark:bg-dark-700 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
      >
        <option value="">All Priority</option>
        {PRIORITIES.map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
      </select>

      {/* Category */}
      <select
        value={filters.category || ''}
        onChange={(e) => update('category', e.target.value)}
        className="text-sm px-3 py-1.5 rounded-xl border border-slate-200 dark:border-dark-500 bg-white dark:bg-dark-700 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
      >
        <option value="">All Categories</option>
        {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.icon} {c.label}</option>)}
      </select>

      {/* Sort */}
      <div className="flex items-center gap-1.5 ml-2 text-sm font-medium text-slate-500 dark:text-slate-400">
        <ArrowUpDown size={14} />
        Sort:
      </div>
      <select
        value={filters.sortBy || 'createdAt'}
        onChange={(e) => update('sortBy', e.target.value)}
        className="text-sm px-3 py-1.5 rounded-xl border border-slate-200 dark:border-dark-500 bg-white dark:bg-dark-700 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
      >
        <option value="createdAt">Newest First</option>
        <option value="dueDate">Due Date</option>
        <option value="priority">Priority</option>
        <option value="updatedAt">Recently Updated</option>
      </select>

      {/* Clear filters */}
      {(filters.status || filters.priority || filters.category) && (
        <button
          onClick={() => onChange({ sortBy: 'createdAt', sortOrder: 'desc' })}
          className="text-sm text-primary-600 dark:text-primary-400 hover:underline font-medium"
        >
          Clear filters
        </button>
      )}
    </div>
  );
};

export default TaskFilters;
