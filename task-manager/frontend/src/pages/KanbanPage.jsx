/**
 * Kanban Board Page
 * Drag & Drop using @dnd-kit
 */

import React, { useState, useMemo } from 'react';
import {
  DndContext, DragOverlay, closestCorners, PointerSensor,
  useSensor, useSensors, useDroppable
} from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable';
import Header from '../components/layout/Header';
import TaskCard from '../components/tasks/TaskCard';
import TaskModal from '../components/tasks/TaskModal';
import { useTasks } from '../hooks/useTasks';
import { Plus } from 'lucide-react';
import api from '../utils/api';
import toast from 'react-hot-toast';

const COLUMNS = [
  { id: 'todo', label: 'To Do', color: 'border-slate-300 dark:border-slate-600', headerColor: 'text-slate-600 dark:text-slate-400', dotColor: 'bg-slate-400' },
  { id: 'in-progress', label: 'In Progress', color: 'border-blue-300 dark:border-blue-700', headerColor: 'text-blue-600 dark:text-blue-400', dotColor: 'bg-blue-400' },
  { id: 'completed', label: 'Completed', color: 'border-emerald-300 dark:border-emerald-700', headerColor: 'text-emerald-600 dark:text-emerald-400', dotColor: 'bg-emerald-400' }
];

// Droppable column
const KanbanColumn = ({ column, tasks, onEdit, onDelete, onToggle, onAddTask }) => {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });

  return (
    <div className="kanban-column">
      {/* Column header */}
      <div className={`flex items-center justify-between px-1`}>
        <div className="flex items-center gap-2">
          <span className={`w-2.5 h-2.5 rounded-full ${column.dotColor}`} />
          <h3 className={`font-bold text-sm ${column.headerColor}`}>{column.label}</h3>
          <span className="bg-slate-100 dark:bg-dark-500 text-slate-500 text-xs px-2 py-0.5 rounded-full font-medium">
            {tasks.length}
          </span>
        </div>
        <button
          onClick={() => onAddTask(column.id)}
          className="p-1 rounded-lg text-slate-400 hover:text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-950 transition-all"
          title={`Add to ${column.label}`}
        >
          <Plus size={15} />
        </button>
      </div>

      {/* Drop zone */}
      <div
        ref={setNodeRef}
        className={`
          flex-1 min-h-[500px] flex flex-col gap-3 p-3 rounded-2xl border-2 border-dashed transition-all duration-200
          ${isOver
            ? `${column.color} bg-primary-50 dark:bg-primary-950/10`
            : 'border-slate-200 dark:border-dark-600 bg-slate-50/50 dark:bg-dark-800/50'
          }
        `}
      >
        <SortableContext items={tasks.map(t => t._id)} strategy={verticalListSortingStrategy}>
          {tasks.map(task => (
            <TaskCard
              key={task._id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
              onToggle={onToggle}
              isDraggable
            />
          ))}
        </SortableContext>

        {tasks.length === 0 && (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-12">
            <p className="text-slate-400 dark:text-slate-600 text-sm">Drop tasks here</p>
            <button
              onClick={() => onAddTask(column.id)}
              className="mt-3 text-xs text-primary-500 hover:text-primary-600 font-medium flex items-center gap-1"
            >
              <Plus size={12} /> Add task
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const KanbanPage = () => {
  const { tasks, setTasks, loading, createTask, updateTask, deleteTask, toggleTask } = useTasks();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [defaultStatus, setDefaultStatus] = useState('todo');
  const [activeTask, setActiveTask] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  );

  const tasksByColumn = useMemo(() => ({
    'todo': tasks.filter(t => t.status === 'todo').sort((a, b) => a.columnOrder - b.columnOrder),
    'in-progress': tasks.filter(t => t.status === 'in-progress').sort((a, b) => a.columnOrder - b.columnOrder),
    'completed': tasks.filter(t => t.status === 'completed').sort((a, b) => a.columnOrder - b.columnOrder)
  }), [tasks]);

  const findColumn = (taskId) => {
    return Object.entries(tasksByColumn).find(([_, colTasks]) =>
      colTasks.some(t => t._id === taskId)
    )?.[0];
  };

  const handleDragStart = ({ active }) => {
    setActiveTask(tasks.find(t => t._id === active.id));
  };

  const handleDragEnd = async ({ active, over }) => {
    setActiveTask(null);
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    const activeColumn = findColumn(activeId);
    // overId could be a column id or another task id
    const overColumn = COLUMNS.find(c => c.id === overId)?.id || findColumn(overId);

    if (!activeColumn || !overColumn) return;

    // Moving between columns
    if (activeColumn !== overColumn) {
      const updatedTasks = tasks.map(t =>
        t._id === activeId ? { ...t, status: overColumn } : t
      );
      setTasks(updatedTasks);
      try {
        await api.put(`/tasks/${activeId}`, { status: overColumn });
        toast.success(`Moved to ${overColumn.replace('-', ' ')}`);
      } catch {
        setTasks(tasks); // revert
      }
      return;
    }

    // Reordering within same column
    const colTasks = [...tasksByColumn[activeColumn]];
    const oldIndex = colTasks.findIndex(t => t._id === activeId);
    const newIndex = colTasks.findIndex(t => t._id === overId);
    if (oldIndex === newIndex) return;

    const reordered = arrayMove(colTasks, oldIndex, newIndex);
    const otherTasks = tasks.filter(t => t.status !== activeColumn);
    const newTasks = [...otherTasks, ...reordered];
    setTasks(newTasks);

    try {
      await api.put('/tasks/reorder', {
        tasks: reordered.map((t, i) => ({ id: t._id, columnOrder: i, status: t.status }))
      });
    } catch {
      setTasks(tasks);
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setDefaultStatus(task.status);
    setModalOpen(true);
  };

  const handleAddTask = (status) => {
    setEditingTask(null);
    setDefaultStatus(status);
    setModalOpen(true);
  };

  const handleModalClose = () => {
    setModalOpen(false);
    setEditingTask(null);
  };

  const handleSubmit = async (data) => {
    if (editingTask) {
      await updateTask(editingTask._id, data);
    } else {
      await createTask({ ...data, status: defaultStatus });
    }
  };

  return (
    <div className="flex-1 overflow-hidden flex flex-col">
      <Header
        title="Kanban Board"
        subtitle="Drag & drop tasks between columns"
        onCreateTask={() => handleAddTask('todo')}
      />

      <div className="flex-1 overflow-x-auto p-6">
        {loading ? (
          <div className="flex gap-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="w-80 flex-shrink-0">
                <div className="h-8 w-32 bg-slate-200 dark:bg-dark-600 rounded-xl mb-3 animate-pulse" />
                <div className="space-y-3">
                  {[...Array(3)].map((_, j) => (
                    <div key={j} className="h-28 card animate-pulse bg-slate-100 dark:bg-dark-600" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <DndContext
            sensors={sensors}
            collisionDetection={closestCorners}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
          >
            <div className="flex gap-6 min-h-full pb-6">
              {COLUMNS.map(column => (
                <KanbanColumn
                  key={column.id}
                  column={column}
                  tasks={tasksByColumn[column.id]}
                  onEdit={handleEdit}
                  onDelete={deleteTask}
                  onToggle={toggleTask}
                  onAddTask={handleAddTask}
                />
              ))}
            </div>

            {/* Drag overlay */}
            <DragOverlay>
              {activeTask && (
                <div className="rotate-2 opacity-90">
                  <TaskCard
                    task={activeTask}
                    onEdit={() => {}}
                    onDelete={() => {}}
                    onToggle={() => {}}
                  />
                </div>
              )}
            </DragOverlay>
          </DndContext>
        )}
      </div>

      <TaskModal
        isOpen={modalOpen}
        onClose={handleModalClose}
        onSubmit={handleSubmit}
        task={editingTask}
      />
    </div>
  );
};

export default KanbanPage;
