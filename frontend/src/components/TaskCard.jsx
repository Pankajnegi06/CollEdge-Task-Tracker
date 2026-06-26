import { HiTrash, HiPencil } from 'react-icons/hi2';

const priorityColors = {
  low: '#22c55e',
  medium: '#f59e0b',
  high: '#ef4444'
};

const statusLabels = {
  'pending': 'Pending',
  'in-progress': 'In Progress',
  'done': 'Done'
};

const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => {
  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'done';

  const formatDate = (dateStr) => {
    if (!dateStr) return null;
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric', month: 'short', year: 'numeric'
    });
  };

  const cycleStatus = () => {
    const order = ['pending', 'in-progress', 'done'];
    const next = order[(order.indexOf(task.status) + 1) % 3];
    onStatusChange(task._id, next);
  };

  return (
    <div className={`task-card ${task.status === 'done' ? 'completed' : ''} ${isOverdue ? 'overdue' : ''}`}>
      <div className="task-card-header">
        <span
          className="priority-dot"
          style={{ background: priorityColors[task.priority] }}
          title={task.priority + ' priority'}
        />
        <h3 className="task-title">{task.title}</h3>
        <div className="task-actions">
          <button className="icon-btn" onClick={() => onEdit(task)} title="Edit">
            <HiPencil />
          </button>
          <button className="icon-btn delete" onClick={() => onDelete(task._id)} title="Delete">
            <HiTrash />
          </button>
        </div>
      </div>

      {task.description && (
        <p className="task-desc">{task.description}</p>
      )}

      <div className="task-meta">
        <button className={`status-badge ${task.status}`} onClick={cycleStatus}>
          {statusLabels[task.status]}
        </button>
        {task.dueDate && (
          <span className={`due-date ${isOverdue ? 'overdue-text' : ''}`}>
            {isOverdue ? '⚠ ' : ''}Due {formatDate(task.dueDate)}
          </span>
        )}
      </div>
    </div>
  );
};

export default TaskCard;
