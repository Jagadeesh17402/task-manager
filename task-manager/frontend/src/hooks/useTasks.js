/**
 * useTasks Hook
 * Centralized task state management with filtering and CRUD
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import api from '../utils/api';
import toast from 'react-hot-toast';

export const useTasks = (filters = {}) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const abortRef = useRef(null);

  const fetchTasks = useCallback(async (params = {}) => {
    if (abortRef.current) abortRef.current.abort();
    abortRef.current = new AbortController();

    setLoading(true);
    setError(null);
    try {
      const queryParams = { ...filters, ...params };
      const { data } = await api.get('/tasks', {
        params: queryParams,
        signal: abortRef.current.signal
      });
      setTasks(data.tasks);
    } catch (err) {
      if (err.name !== 'CanceledError') {
        setError(err.response?.data?.message || 'Failed to fetch tasks');
      }
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(filters)]);

  useEffect(() => {
    fetchTasks();
    return () => abortRef.current?.abort();
  }, [fetchTasks]);

  const createTask = useCallback(async (taskData) => {
    try {
      const { data } = await api.post('/tasks', taskData);
      setTasks(prev => [data.task, ...prev]);
      toast.success('Task created!');
      return data.task;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create task');
      throw err;
    }
  }, []);

  const updateTask = useCallback(async (id, updates) => {
    try {
      const { data } = await api.put(`/tasks/${id}`, updates);
      setTasks(prev => prev.map(t => t._id === id ? data.task : t));
      toast.success('Task updated!');
      return data.task;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update task');
      throw err;
    }
  }, []);

  const deleteTask = useCallback(async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks(prev => prev.filter(t => t._id !== id));
      toast.success('Task deleted');
    } catch (err) {
      toast.error('Failed to delete task');
      throw err;
    }
  }, []);

  const toggleTask = useCallback(async (id) => {
    try {
      const { data } = await api.patch(`/tasks/${id}/toggle`);
      setTasks(prev => prev.map(t => t._id === id ? data.task : t));
      const isComplete = data.task.status === 'completed';
      toast.success(isComplete ? '✅ Task completed!' : 'Task reopened');
      return data.task;
    } catch (err) {
      toast.error('Failed to update task');
      throw err;
    }
  }, []);

  const reorderTasks = useCallback(async (reorderedTasks) => {
    setTasks(reorderedTasks);
    try {
      await api.put('/tasks/reorder', {
        tasks: reorderedTasks.map((t, i) => ({ id: t._id, columnOrder: i, status: t.status }))
      });
    } catch {
      // Silently fail reorder, refetch
      fetchTasks();
    }
  }, [fetchTasks]);

  return { tasks, setTasks, loading, error, fetchTasks, createTask, updateTask, deleteTask, toggleTask, reorderTasks };
};
