import React, { useState, useEffect } from 'react';
import { Trash2, Plus, Search, CheckCircle2, Circle, Star, Calendar, Zap, Flame, Rocket } from 'lucide-react';

export default function TodoApp() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPriority, setFilterPriority] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [dueDate, setDueDate] = useState('');
  const [selectedPriority, setSelectedPriority] = useState('medium');
  const [selectedCategory, setSelectedCategory] = useState('work');

  const categories = [
    { id: 'work', label: 'Work', color: 'from-cyan-500 via-cyan-400 to-blue-500', icon: '💼', neon: '#00FFFF' },
    { id: 'personal', label: 'Personal', color: 'from-fuchsia-500 via-pink-500 to-rose-500', icon: '✨', neon: '#FF00FF' },
    { id: 'shopping', label: 'Shopping', color: 'from-orange-500 via-red-500 to-pink-500', icon: '🛍️', neon: '#FF6B00' },
    { id: 'health', label: 'Health', color: 'from-lime-400 via-green-500 to-emerald-600', icon: '💚', neon: '#00FF00' },
  ];

  const priorities = [
    { id: 'low', label: 'Low', color: 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50' },
    { id: 'medium', label: 'Medium', color: 'bg-orange-500/20 text-orange-300 border border-orange-500/50' },
    { id: 'high', label: 'High', color: 'bg-red-500/20 text-red-300 border border-red-500/50' },
  ];

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('tasks');
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newTask = {
      id: Date.now(),
      text: inputValue,
      completed: false,
      priority: selectedPriority,
      category: selectedCategory,
      dueDate: dueDate,
      createdAt: new Date().toISOString(),
    };

    setTasks([newTask, ...tasks]);
    setInputValue('');
    setDueDate('');
    setSelectedPriority('medium');
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const getFilteredTasks = () => {
    return tasks.filter(task => {
      const matchesSearch = task.text.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPriority = filterPriority === 'all' || task.priority === filterPriority;
      const matchesCategory = filterCategory === 'all' || task.category === filterCategory;
      return matchesSearch && matchesPriority && matchesCategory;
    });
  };

  const filteredTasks = getFilteredTasks();
  const completedCount = filteredTasks.filter(t => t.completed).length;
  const progressPercent = filteredTasks.length > 0 ? Math.round((completedCount / filteredTasks.length) * 100) : 0;

  const getCategoryColor = (catId) => {
    return categories.find(c => c.id === catId)?.color || 'from-gray-400 to-gray-500';
  };

  const getCategoryIcon = (catId) => {
    return categories.find(c => c.id === catId)?.icon || '📌';
  };

  const getPriorityColor = (priority) => {
    return priorities.find(p => p.id === priority)?.color || '';
  };

  return (
    <div className="min-h-screen bg-black overflow-hidden">
      {/* Dynamic neon background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Animated gradient blobs */}
        <div className="absolute -top-1/2 -right-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-1/4 -left-1/4 w-96 h-96 bg-fuchsia-500 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-orange-500 rounded-full mix-blend-screen filter blur-3xl opacity-25 animate-pulse" style={{ animationDelay: '4s' }}></div>
        <div className="absolute bottom-1/3 left-1/3 w-80 h-80 bg-lime-400 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '3s' }}></div>
        
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-5 bg-[linear-gradient(0deg,transparent_24%,rgba(0,255,255,0.05)_25%,rgba(0,255,255,0.05)_26%,transparent_27%,transparent_74%,rgba(0,255,255,0.05)_75%,rgba(0,255,255,0.05)_76%,transparent_77%,transparent),linear-gradient(90deg,transparent_24%,rgba(0,255,255,0.05)_25%,rgba(0,255,255,0.05)_26%,transparent_27%,transparent_74%,rgba(0,255,255,0.05)_75%,rgba(0,255,255,0.05)_76%,transparent_77%,transparent)] bg-[length:50px_50px]"></div>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto p-6 md:p-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 via-fuchsia-500 to-orange-500 rounded-3xl flex items-center justify-center shadow-2xl shadow-cyan-500/50 animate-spin-slow">
              <Rocket className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-5xl font-black bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-orange-400 bg-clip-text text-transparent drop-shadow-2xl">TaskFlow</h1>
              <p className="text-sm font-bold text-transparent bg-gradient-to-r from-lime-400 to-cyan-400 bg-clip-text">ULTRA PRODUCTIVITY</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        {filteredTasks.length > 0 && (
          <div className="mb-6 p-6 bg-gradient-to-r from-cyan-500/10 via-fuchsia-500/10 to-orange-500/10 backdrop-blur-xl rounded-2xl border-2 border-cyan-500/50 shadow-2xl shadow-cyan-500/30 animate-fade-in">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-bold text-cyan-300 drop-shadow-lg">PROGRESS TRACKING</span>
              <span className="text-lg font-black bg-gradient-to-r from-cyan-400 to-fuchsia-400 bg-clip-text text-transparent">{completedCount}/{filteredTasks.length}</span>
            </div>
            <div className="w-full h-3 bg-black/50 rounded-full overflow-hidden border border-cyan-500/30">
              <div
                className="h-full bg-gradient-to-r from-cyan-500 via-fuchsia-500 to-orange-500 rounded-full transition-all duration-500 shadow-lg shadow-cyan-500/50"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}

        {/* Add Task Form */}
        <form onSubmit={addTask} className="mb-8 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <div className="space-y-3">
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Type your next task..."
                  className="w-full px-5 py-4 bg-black/40 backdrop-blur-xl border-2 border-cyan-500/50 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 focus:bg-black/50 focus:shadow-lg focus:shadow-cyan-500/50 transition-all font-medium"
                />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500 to-fuchsia-500 opacity-0 hover:opacity-10 pointer-events-none transition-opacity"></div>
              </div>
              <button
                type="submit"
                className="px-8 py-4 bg-gradient-to-r from-fuchsia-500 via-orange-500 to-red-500 rounded-2xl font-black text-white hover:shadow-2xl hover:shadow-fuchsia-500/50 transition-all hover:scale-110 active:scale-95 flex items-center gap-2 uppercase tracking-wider border-2 border-transparent hover:border-fuchsia-300"
              >
                <Flame className="w-5 h-5" />
                Add
              </button>
            </div>

            {/* Task Options */}
            <div className="grid grid-cols-3 gap-3 bg-black/20 p-4 rounded-2xl border border-cyan-500/30 backdrop-blur-xl">
              <div>
                <label className="text-xs font-black text-cyan-300 mb-2 block drop-shadow-lg">⚡ PRIORITY</label>
                <select
                  value={selectedPriority}
                  onChange={(e) => setSelectedPriority(e.target.value)}
                  className="w-full px-3 py-2 bg-black/50 border-2 border-orange-500/50 rounded-xl text-white text-sm focus:outline-none focus:border-orange-400 focus:shadow-lg focus:shadow-orange-500/40 font-bold"
                >
                  {priorities.map(p => <option key={p.id} value={p.id}>{p.label}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-black text-fuchsia-300 mb-2 block drop-shadow-lg">🎯 CATEGORY</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-3 py-2 bg-black/50 border-2 border-fuchsia-500/50 rounded-xl text-white text-sm focus:outline-none focus:border-fuchsia-400 focus:shadow-lg focus:shadow-fuchsia-500/40 font-bold"
                >
                  {categories.map(c => <option key={c.id} value={c.id}>{c.icon} {c.label}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-black text-lime-300 mb-2 block drop-shadow-lg">📅 DUE DATE</label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full px-3 py-2 bg-black/50 border-2 border-lime-500/50 rounded-xl text-white text-sm focus:outline-none focus:border-lime-400 focus:shadow-lg focus:shadow-lime-500/40 font-bold"
                />
              </div>
            </div>
          </div>
        </form>

        {/* Filters */}
        <div className="mb-6 space-y-3 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-4 w-5 h-5 text-cyan-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="🔎 Search tasks..."
              className="w-full pl-12 pr-5 py-4 bg-black/40 backdrop-blur-xl border-2 border-cyan-500/40 rounded-2xl text-white placeholder-cyan-300/50 focus:outline-none focus:border-cyan-400 focus:shadow-lg focus:shadow-cyan-500/50 font-medium transition-all"
            />
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2 p-4 bg-gradient-to-r from-black/40 via-black/50 to-black/40 rounded-2xl border border-orange-500/30 backdrop-blur-xl">
            <div className="text-xs font-black text-orange-400 self-center drop-shadow-lg">PRIORITY:</div>
            <button
              onClick={() => setFilterPriority('all')}
              className={`px-4 py-2 rounded-xl text-sm font-black transition-all uppercase tracking-wider ${
                filterPriority === 'all'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-2xl shadow-cyan-500/50 border-2 border-cyan-300'
                  : 'bg-black/50 text-gray-300 hover:bg-black/70 border-2 border-orange-500/30 hover:border-orange-500/50'
              }`}
            >
              All
            </button>
            {priorities.map(p => (
              <button
                key={p.id}
                onClick={() => setFilterPriority(p.id)}
                className={`px-4 py-2 rounded-xl text-sm font-black transition-all uppercase tracking-wider ${
                  filterPriority === p.id
                    ? `bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-2xl shadow-orange-500/50 border-2 border-orange-300`
                    : 'bg-black/50 text-gray-300 hover:bg-black/70 border-2 border-orange-500/30 hover:border-orange-500/50'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 p-4 bg-gradient-to-r from-black/40 via-black/50 to-black/40 rounded-2xl border border-fuchsia-500/30 backdrop-blur-xl">
            <div className="text-xs font-black text-fuchsia-400 self-center drop-shadow-lg">CATEGORY:</div>
            <button
              onClick={() => setFilterCategory('all')}
              className={`px-4 py-2 rounded-xl text-sm font-black transition-all uppercase tracking-wider ${
                filterCategory === 'all'
                  ? 'bg-gradient-to-r from-fuchsia-500 to-pink-500 text-white shadow-2xl shadow-fuchsia-500/50 border-2 border-fuchsia-300'
                  : 'bg-black/50 text-gray-300 hover:bg-black/70 border-2 border-fuchsia-500/30 hover:border-fuchsia-500/50'
              }`}
            >
              All
            </button>
            {categories.map(c => (
              <button
                key={c.id}
                onClick={() => setFilterCategory(c.id)}
                className={`px-4 py-2 rounded-xl text-sm font-black transition-all uppercase tracking-wider ${
                  filterCategory === c.id
                    ? `bg-gradient-to-r ${c.color} text-white shadow-2xl border-2 border-white/50`
                    : 'bg-black/50 text-gray-300 hover:bg-black/70 border-2 border-fuchsia-500/30 hover:border-fuchsia-500/50'
                }`}
              >
                {c.icon} {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tasks List */}
        <div className="space-y-3">
          {filteredTasks.length === 0 ? (
            <div className="text-center py-20 animate-fade-in">
              <div className="text-7xl mb-4 drop-shadow-lg">🚀</div>
              <p className="text-transparent bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-orange-400 bg-clip-text text-xl font-black">
                {tasks.length === 0 ? '✨ Time to create your first task!' : '📭 No tasks match your filters'}
              </p>
              <p className="text-gray-400 text-sm mt-2 font-semibold">Let's get productive!</p>
            </div>
          ) : (
            filteredTasks.map((task, index) => (
              <div
                key={task.id}
                className="group animate-fade-in backdrop-blur-xl bg-gradient-to-r from-cyan-500/5 via-fuchsia-500/5 to-orange-500/5 border-2 border-cyan-500/30 rounded-2xl p-5 hover:border-fuchsia-500/50 hover:bg-gradient-to-r hover:from-cyan-500/10 hover:via-fuchsia-500/10 hover:to-orange-500/10 transition-all hover:shadow-2xl hover:shadow-fuchsia-500/30 cursor-pointer"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex items-start gap-4">
                  {/* Checkbox */}
                  <button
                    onClick={() => toggleTask(task.id)}
                    className="mt-1 flex-shrink-0 focus:outline-none transition-transform hover:scale-125 active:scale-95"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="w-7 h-7 text-lime-400 drop-shadow-lg shadow-lime-400/50 animate-pulse" />
                    ) : (
                      <Circle className="w-7 h-7 text-cyan-400 hover:text-fuchsia-400 transition-colors drop-shadow-lg" />
                    )}
                  </button>

                  {/* Task Content */}
                  <div className="flex-1 min-w-0">
                    <p
                      className={`text-base font-black transition-all drop-shadow-lg ${
                        task.completed
                          ? 'text-gray-500 line-through'
                          : 'text-transparent bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-orange-300 bg-clip-text'
                      }`}
                    >
                      {task.text}
                    </p>

                    {/* Meta Info */}
                    <div className="flex flex-wrap items-center gap-2 mt-3">
                      {/* Category Badge */}
                      <span className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-black bg-gradient-to-r ${task.category === categories[0].id ? 'from-cyan-500/40 to-blue-500/40 border-2 border-cyan-400/70 text-cyan-200 shadow-lg shadow-cyan-500/30' : task.category === categories[1].id ? 'from-fuchsia-500/40 to-pink-500/40 border-2 border-fuchsia-400/70 text-fuchsia-200 shadow-lg shadow-fuchsia-500/30' : task.category === categories[2].id ? 'from-orange-500/40 to-red-500/40 border-2 border-orange-400/70 text-orange-200 shadow-lg shadow-orange-500/30' : 'from-lime-500/40 to-green-500/40 border-2 border-lime-400/70 text-lime-200 shadow-lg shadow-lime-500/30'} uppercase tracking-wider drop-shadow-lg`}>
                        {getCategoryIcon(task.category)} {task.category}
                      </span>

                      {/* Priority Badge */}
                      <span className={`px-3 py-1.5 rounded-xl text-xs font-black ${getPriorityColor(task.priority)} uppercase tracking-wider drop-shadow-lg`}>
                        {task.priority === 'high' ? '🔥' : task.priority === 'medium' ? '⚡' : '💧'} {task.priority}
                      </span>

                      {/* Due Date */}
                      {task.dueDate && (
                        <span className="inline-flex items-center gap-1.5 text-xs text-lime-300 px-3 py-1.5 bg-lime-500/20 rounded-xl border-2 border-lime-500/50 font-black uppercase tracking-wider drop-shadow-lg shadow-lime-500/20">
                          <Calendar className="w-4 h-4" />
                          {new Date(task.dueDate).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Delete Button */}
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="flex-shrink-0 p-2 text-gray-400 hover:text-red-500 hover:bg-red-500/30 rounded-xl transition-all opacity-0 group-hover:opacity-100 active:scale-95 border-2 border-transparent hover:border-red-500 font-black drop-shadow-lg"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Stats */}
        {tasks.length > 0 && (
          <div className="mt-8 pt-6 border-t-2 border-cyan-500/30 text-center space-y-2 animate-fade-in">
            <p className="text-transparent bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-orange-400 bg-clip-text font-black text-lg drop-shadow-lg">
              📊 {tasks.length} TOTAL • {tasks.filter(t => t.completed).length} COMPLETED • {tasks.filter(t => !t.completed).length} REMAINING
            </p>
            <div className="h-1 bg-gradient-to-r from-cyan-500 via-fuchsia-500 to-orange-500 rounded-full shadow-lg shadow-cyan-500/50 mx-auto w-1/2"></div>
          </div>
        )}
      </div>

      {/* Global Styles */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .animate-fade-in {
          animation: fadeIn 0.5s ease-out forwards;
          opacity: 0;
        }

        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-fade-in,
          .animate-pulse,
          .animate-spin-slow {
            animation: none;
            opacity: 1;
          }
        }

        /* Neon glow effect */
        input:focus {
          box-shadow: 0 0 20px rgba(0, 255, 255, 0.5) !important;
        }

        select:focus {
          box-shadow: 0 0 15px rgba(0, 255, 255, 0.4) !important;
        }

        /* Scrollbar styling */
        ::-webkit-scrollbar {
          width: 10px;
        }

        ::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.5);
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #00FFFF, #FF00FF, #FF6B00);
          border-radius: 5px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, #FF6B00, #FF00FF, #00FFFF);
        }
      `}</style>
    </div>
  );
}