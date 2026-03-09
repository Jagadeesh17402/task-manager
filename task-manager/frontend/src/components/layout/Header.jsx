/**
 * Header / Top bar component
 */

import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Bell, Plus, X } from 'lucide-react';
import api from '../../utils/api';
import { getCategoryInfo, getPriorityInfo, formatDate } from '../../utils/constants';

const Header = ({ title, subtitle, onCreateTask }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const searchRef = useRef(null);
  const navigate = useNavigate();

  // Keyboard shortcut ⌘K / Ctrl+K
  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setShowSearch(true);
        setTimeout(() => searchRef.current?.focus(), 100);
      }
      if (e.key === 'Escape') {
        setShowSearch(false);
        setSearchQuery('');
        setSearchResults([]);
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  // Debounced search
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }
    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        const { data } = await api.get('/tasks', { params: { search: searchQuery, limit: 5 } });
        setSearchResults(data.tasks);
      } catch { /* noop */ }
      setSearching(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  return (
    <>
      {/* Main header */}
      <header className="bg-white dark:bg-dark-800 border-b border-slate-200 dark:border-dark-600 px-6 py-4 flex items-center justify-between gap-4 sticky top-0 z-30 lg:ml-0">
        {/* Title */}
        <div className="lg:ml-0 ml-12">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white leading-tight">{title}</h2>
          {subtitle && <p className="text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          {/* Search trigger */}
          <button
            onClick={() => { setShowSearch(true); setTimeout(() => searchRef.current?.focus(), 100); }}
            className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-100 dark:bg-dark-600 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-dark-500 transition-all text-sm font-medium"
          >
            <Search size={15} />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden sm:inline text-xs bg-white dark:bg-dark-500 px-1.5 py-0.5 rounded-md shadow-sm font-mono">⌘K</kbd>
          </button>

          {/* Notifications */}
          <button className="relative p-2.5 rounded-xl bg-slate-100 dark:bg-dark-600 text-slate-500 hover:bg-slate-200 dark:hover:bg-dark-500 transition-all">
            <Bell size={17} />
            <span className="notification-dot" />
          </button>

          {/* Create task */}
          {onCreateTask && (
            <button onClick={onCreateTask} className="btn-primary text-sm">
              <Plus size={16} />
              <span className="hidden sm:inline">New Task</span>
            </button>
          )}
        </div>
      </header>

      {/* Search overlay */}
      {showSearch && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => { setShowSearch(false); setSearchQuery(''); setSearchResults([]); }}
          />
          <div className="relative w-full max-w-2xl bg-white dark:bg-dark-700 rounded-2xl shadow-2xl border border-slate-200 dark:border-dark-500 overflow-hidden animate-scale-in">
            {/* Search input */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-200 dark:border-dark-500">
              <Search size={18} className="text-slate-400 flex-shrink-0" />
              <input
                ref={searchRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tasks, descriptions, tags..."
                className="flex-1 bg-transparent text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none text-base"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Results */}
            <div className="max-h-96 overflow-y-auto">
              {searching && (
                <div className="p-6 text-center text-slate-500 text-sm">Searching...</div>
              )}
              {!searching && searchQuery && searchResults.length === 0 && (
                <div className="p-6 text-center text-slate-500 text-sm">No tasks found for "{searchQuery}"</div>
              )}
              {!searching && searchResults.map(task => {
                const cat = getCategoryInfo(task.category);
                const dateInfo = formatDate(task.dueDate);
                return (
                  <button
                    key={task._id}
                    className="w-full flex items-center gap-3 px-5 py-3.5 hover:bg-slate-50 dark:hover:bg-dark-600 transition-colors text-left border-b border-slate-100 dark:border-dark-600 last:border-0"
                    onClick={() => { navigate('/tasks'); setShowSearch(false); }}
                  >
                    <span className="text-xl flex-shrink-0">{cat.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium truncate ${task.status === 'completed' ? 'line-through text-slate-400' : 'text-slate-900 dark:text-white'}`}>
                        {task.title}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">{cat.label}</p>
                    </div>
                    {dateInfo && (
                      <span className={`text-xs px-2 py-1 rounded-lg flex-shrink-0 ${dateInfo.overdue ? 'bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-400' : 'bg-slate-100 text-slate-600 dark:bg-dark-500 dark:text-slate-400'}`}>
                        {dateInfo.text}
                      </span>
                    )}
                  </button>
                );
              })}
              {!searchQuery && (
                <div className="p-6 text-center text-slate-400 text-sm">
                  <p>Type to search your tasks</p>
                  <p className="text-xs mt-1 opacity-60">Press Esc to close</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
