/**
 * TaskCard Component
 * Individual task card with all actions
 */

import React, { useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { CheckCircle2, Circle, Pencil, Trash2, Tag, Calendar, GripVertical, Clock } from 'lucide-react';
import { getCategoryInfo, getPriorityInfo, formatDate } from '../../utils/constants';

const TaskCard = ({ task, onEdit, onDelete, onToggle, isDraggable = false }) => {
  const [deleting, setDeleting] = useState(false);

  const {
    attributes, listeners, setNodeRef, transform, transition, isDragging
  } = useSortable({ id: task._id, disabled: !isDraggable });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
    zIndex: isDragging ? 1000 : 'auto'
  };

  const categoryInfo = getCategoryInfo(task.category);
  const priorityInfo = getPriorityInfo(task.priority);
  const dateInfo = task.dueDate ? formatDate(task.dueDate) : null;
  const isComplete = task.status === 'completed';

  const handleDelete = async (e) => {
    e.stopPropagation();
    setDeleting(true);
    try {
      await onDelete(task._id);
    } catch {
      setDeleting(false);
    }
  };

  return (
    <div
      ref={isDraggable ? setNodeRef : null}
      style={isDraggable ? style : {}}
      className={`
        card group relative p-4 cursor-default select-none
        transition-all duration-200 hover:shadow-md
        ${isComplete ? 'opacity-70' : ''}
        ${isDragging ? 'shadow-xl rotate-1' : ''}
      `}
    >
      {/* Category color strip */}
      <div
        className="absolute left-0 top-3 bottom-3 w-1 rounded-full opacity-80"
        style={{ backgroundColor: categoryInfo.color }}
      />

      <div className="pl-3">
        {/* Top row: complete toggle + drag handle */}
        <div className="flex items-start gap-2.5">
          {/* Checkbox */}
          <button
            onClick={() => onToggle(task._id)}
            className="flex-shrink-0 mt-0.5 transition-transform active:scale-90"
            title={isComplete ? 'Mark as incomplete' : 'Mark as complete'}
          >
            {isComplete
              ? <CheckCircle2 size={18} className="text-emerald-500" />
              : <Circle size={18} className="text-slate-300 dark:text-slate-600 hover:text-primary-500 transition-colors" />
            }
          </button>

          {/* Title */}
          <p className={`flex-1 text-sm font-semibold leading-snug ${isComplete ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-800 dark:text-slate-100'}`}>
            {task.title}
          </p>

          {/* Drag handle */}
          {isDraggable && (
            <button
              {...attributes}
              {...listeners}
              className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing p-1 -mr-1 text-slate-300 dark:text-slate-600 hover:text-slate-500"
            >
              <GripVertical size={14} />
            </button>
          )}
        </div>

        {/* Description */}
        {task.description && (
          <p className="mt-1.5 pl-7 text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
            {task.description}
          </p>
        )}

        {/* Tags */}
        {task.tags && task.tags.length > 0 && (
          <div className="mt-2 pl-7 flex flex-wrap gap-1">
            {task.tags.slice(0, 3).map(tag => (
              <span key={tag} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 dark:bg-dark-500 text-slate-600 dark:text-slate-400 text-xs">
                <Tag size={9} />
                {tag}
              </span>
            ))}
            {task.tags.length > 3 && (
              <span className="text-xs text-slate-400">+{task.tags.length - 3}</span>
            )}
          </div>
        )}

        {/* Footer: meta info + actions */}
        <div className="mt-3 pl-7 flex items-center gap-2 flex-wrap">
          {/* Priority badge */}
          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium ${priorityInfo.bg} ${priorityInfo.color}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${priorityInfo.dot}`} />
            {task.priority}
          </span>

          {/* Category */}
          <span className="text-xs px-2 py-0.5 rounded-md bg-slate-100 dark:bg-dark-500 text-slate-500 dark:text-slate-400">
            {categoryInfo.icon} {categoryInfo.label}
          </span>

          {/* Due date */}
          {dateInfo && (
            <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-md font-medium
              ${dateInfo.overdue
                ? 'bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-400'
                : dateInfo.soon
                  ? 'bg-amber-100 text-amber-600 dark:bg-amber-950 dark:text-amber-400'
                  : 'bg-slate-100 text-slate-500 dark:bg-dark-500 dark:text-slate-400'
              }`}
            >
              <Clock size={10} />
              {dateInfo.text}
            </span>
          )}

          {/* Spacer */}
          <div className="ml-auto flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={(e) => { e.stopPropagation(); onEdit(task); }}
              className="p-1.5 rounded-lg text-slate-400 hover:text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-950 transition-all"
              title="Edit task"
            >
              <Pencil size={13} />
            </button>
            <button
              onClick={handleDelete}
              disabled={deleting}
              className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950 transition-all disabled:opacity-50"
              title="Delete task"
            >
              <Trash2 size={13} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
