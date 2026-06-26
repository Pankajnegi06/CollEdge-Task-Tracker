import { useState, useEffect, useMemo } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import TaskForm from './components/TaskForm';
import TaskCard from './components/TaskCard';
import StatsBar from './components/StatsBar';
import FilterBar from './components/FilterBar';
import * as api from './api/tasks';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [editTask, setEditTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [filters, setFilters] = useState({
    status: 'all',
    priority: 'all',
    sort: 'createdAt',
    search: ''
  });

  const loadTasks = async () => {
    try {
      const params = {};
      if (filters.status !== 'all') params.status = filters.status;
      if (filters.priority !== 'all') params.priority = filters.priority;
      if (filters.sort) params.sort = filters.sort;

      const [tasksRes, statsRes] = await Promise.all([
        api.fetchTasks(params),
        api.fetchStats()
      ]);
      setTasks(tasksRes.data);
      setStats(statsRes.data);
    } catch (err) {
      toast.error('Could not load tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, [filters.status, filters.priority, filters.sort]);

  const filteredTasks = useMemo(() => {
    if (!filters.search) return tasks;
    const q = filters.search.toLowerCase();
    return tasks.filter(t =>
      t.title.toLowerCase().includes(q) ||
      (t.description && t.description.toLowerCase().includes(q))
    );
  }, [tasks, filters.search]);

  const handleCreate = async (data) => {
    try {
      await api.createTask(data);
      toast.success('Task added');
      setShowForm(false);
      loadTasks();
    } catch (err) {
      const msg = err.response?.data?.errors?.[0]?.msg || err.response?.data?.message || 'Failed to add task';
      toast.error(msg);
    }
  };

  const handleUpdate = async (data) => {
    try {
      await api.updateTask(editTask._id, data);
      toast.success('Task updated');
      setEditTask(null);
      setShowForm(false);
      loadTasks();
    } catch (err) {
      toast.error('Failed to update task');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await api.deleteTask(id);
      toast.success('Task deleted');
      loadTasks();
    } catch (err) {
      toast.error('Failed to delete');
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await api.updateTask(id, { status });
      if (status === 'done') toast.success('Nice, task completed! 🎉');
      loadTasks();
    } catch (err) {
      toast.error('Failed to update status');
    }
  };

  const handleEdit = (task) => {
    setEditTask(task);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app">
      <Toaster position="top-right" toastOptions={{ duration: 3000 }} />

      <header className="header">
        <div className="header-content">
          <div>
            <h1>CollEdge Tracker</h1>
            <p className="subtitle">Stay on top of your tasks</p>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => { setShowForm(!showForm); setEditTask(null); }}
          >
            {showForm ? '✕ Close' : '+ New Task'}
          </button>
        </div>
      </header>

      <main className="main">
        <StatsBar stats={stats} />

        {showForm && (
          <TaskForm
            onSubmit={editTask ? handleUpdate : handleCreate}
            editTask={editTask}
            onCancel={() => { setEditTask(null); setShowForm(false); }}
          />
        )}

        <FilterBar filters={filters} onChange={setFilters} />

        {loading ? (
          <div className="loading">
            <div className="spinner" />
            <p>Loading tasks...</p>
          </div>
        ) : filteredTasks.length === 0 ? (
          <div className="empty-state">
            <p>No tasks found</p>
            <span>Create a new task to get started</span>
          </div>
        ) : (
          <div className="task-grid">
            {filteredTasks.map(task => (
              <TaskCard
                key={task._id}
                task={task}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onStatusChange={handleStatusChange}
              />
            ))}
          </div>
        )}
      </main>

      <footer className="footer">
        <p>CollEdge Tracker &copy; {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}

export default App;
