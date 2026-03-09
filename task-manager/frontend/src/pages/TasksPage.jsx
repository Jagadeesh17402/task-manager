/**
 * Tasks List Page - Table/List view with filters
 */

import React, { useState } from 'react';
import Header from '../components/layout/Header';
import TaskCard from '../components/tasks/TaskCard';
import TaskModal from '../components/tasks/TaskModal';
import TaskFilters from '../components/tasks/TaskFilters';
import { useTasks } from '../hooks/useTasks';
import { Download, LayoutList, Search } from 'lucide-react';
import api from '../utils/api';
import toast from 'react-hot-toast';

const TasksPage = () => {
  const [filters, setFilters] = useState({ sortBy: 'createdAt', sortOrder: 'desc' });
  const [searchQuery, setSearchQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const { tasks, loading, createTask, updateTask, deleteTask, toggleTask, fetchTasks } = useTasks({
    ...filters,
    ...(searchQuery ? { search: searchQuery } : {})
  });

  const handleEdit = (task) => {
    setEditingTask(task);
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
      await createTask(data);
    }
  };

  const handleExport = async () => {
    try {
      const response = await api.get('/tasks/export', { responseType: 'blob' });
      const url = URL.createObjectURL(response.data);
      const a = document.createElement('a');
      a.href = url;
      a.download = `taskflow-export-${Date.now()}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success('Tasks exported to CSV!');
    } catch {
      toast.error('Export failed');
    }
  };

  const tasksByStatus = {
    todo: tasks.filter(t => t.status === 'todo'),
    'in-progress': tasks.filter(t => t.status === 'in-progress'),
    completed: tasks.filter(t => t.status === 'completed')
  };

  return (
    <div className="flex-1 overflow-y-auto">
      <Header
        title="All Tasks"
        subtitle={`${tasks.length} task${tasks.length !== 1 ? 's' : ''} found`}
        onCreateTask={() => { setEditingTask(null); setModalOpen(true); }}
      />

      <div className="p-6 space-y-5 max-w-7xl mx-auto">
        {/* Search + Export */}
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          {/* Search */}
          <div className="relative flex-1 max-w-sm">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tasks..."
              className="input pl-10 py-2.5 text-sm"
            />
          </div>

          {/* Export */}
          <button onClick={handleExport} className="btn-secondary text-sm">
            <Download size={15} />
            Export CSV
          </button>
        </div>

        {/* Filters */}
        <div className="card p-4">
          <TaskFilters filters={filters} onChange={setFilters} />
        </div>

        {/* Task lists by status */}
        {loading ? (
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="card h-24 animate-pulse bg-slate-50 dark:bg-dark-600" />
            ))}
          </div>
        ) : tasks.length === 0 ? (
          <div className="card p-16 text-center">
            <LayoutList size={48} className="mx-auto text-slate-300 dark:text-slate-600 mb-4" />
            <h3 className="text-lg font-bold text-slate-700 dark:text-slate-300">No tasks found</h3>
            <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm">
              {searchQuery ? `No tasks match "${searchQuery}"` : 'Create your first task to get started'}
            </p>
            <button
              onClick={() => { setEditingTask(null); setModalOpen(true); }}
              className="btn-primary mx-auto mt-4"
            >
              Create Task
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {Object.entries(tasksByStatus).map(([status, statusTasks]) => {
              if (statusTasks.length === 0) return null;
              const labels = { 'todo': 'To Do', 'in-progress': 'In Progress', 'completed': 'Completed' };
              const colors = { 'todo': 'text-slate-500', 'in-progress': 'text-blue-500', 'completed': 'text-emerald-500' };
              return (
                <div key={status}>
                  <div className="flex items-center gap-2 mb-3">
                    <h3 className={`font-bold text-sm uppercase tracking-wider ${colors[status]}`}>
                      {labels[status]}
                    </h3>
                    <span className="bg-slate-100 dark:bg-dark-500 text-slate-500 dark:text-slate-400 text-xs px-2 py-0.5 rounded-full font-medium">
                      {statusTasks.length}
                    </span>
                  </div>
                  <div className="space-y-3">
                    {statusTasks.map(task => (
                      <TaskCard
                        key={task._id}
                        task={task}
                        onEdit={handleEdit}
                        onDelete={deleteTask}
                        onToggle={toggleTask}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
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

export default TasksPage;
