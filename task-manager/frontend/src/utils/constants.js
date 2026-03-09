/**
 * App-wide constants
 */

export const PRIORITIES = [
  { value: 'high', label: 'High', color: 'text-red-500', bg: 'bg-red-100 dark:bg-red-950', dot: 'bg-red-500' },
  { value: 'medium', label: 'Medium', color: 'text-amber-500', bg: 'bg-amber-100 dark:bg-amber-950', dot: 'bg-amber-500' },
  { value: 'low', label: 'Low', color: 'text-green-500', bg: 'bg-green-100 dark:bg-green-950', dot: 'bg-green-500' }
];

export const STATUSES = [
  { value: 'todo', label: 'To Do', color: 'text-slate-500', bg: 'bg-slate-100 dark:bg-slate-800', icon: '○' },
  { value: 'in-progress', label: 'In Progress', color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-950', icon: '◐' },
  { value: 'completed', label: 'Completed', color: 'text-emerald-500', bg: 'bg-emerald-100 dark:bg-emerald-950', icon: '●' }
];

export const CATEGORIES = [
  { value: 'personal', label: 'Personal', icon: '👤', color: '#6366f1' },
  { value: 'work', label: 'Work', icon: '💼', color: '#f59e0b' },
  { value: 'school', label: 'School', icon: '🏫', color: '#10b981' },
  { value: 'academic', label: 'Academic', icon: '📚', color: '#3b82f6' },
  { value: 'administrative', label: 'Administrative', icon: '🗂️', color: '#8b5cf6' },
  { value: 'events', label: 'Events', icon: '🎉', color: '#ec4899' },
  { value: 'student-support', label: 'Student Support', icon: '🎓', color: '#14b8a6' },
  { value: 'health', label: 'Health', icon: '❤️', color: '#ef4444' },
  { value: 'finance', label: 'Finance', icon: '💰', color: '#84cc16' },
  { value: 'other', label: 'Other', icon: '📌', color: '#6b7280' }
];

export const getCategoryInfo = (value) =>
  CATEGORIES.find(c => c.value === value) || CATEGORIES[CATEGORIES.length - 1];

export const getPriorityInfo = (value) =>
  PRIORITIES.find(p => p.value === value) || PRIORITIES[1];

export const getStatusInfo = (value) =>
  STATUSES.find(s => s.value === value) || STATUSES[0];

export const formatDate = (date) => {
  if (!date) return null;
  const d = new Date(date);
  const now = new Date();
  const diffMs = d - now;
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays < 0) return { text: `${Math.abs(diffDays)}d overdue`, overdue: true, soon: false };
  if (diffDays === 0) return { text: 'Due today', overdue: false, soon: true };
  if (diffDays === 1) return { text: 'Due tomorrow', overdue: false, soon: true };
  if (diffDays <= 7) return { text: `${diffDays}d left`, overdue: false, soon: true };

  return {
    text: d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: diffDays > 365 ? 'numeric' : undefined }),
    overdue: false,
    soon: false
  };
};
