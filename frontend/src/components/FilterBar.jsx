import { HiMagnifyingGlass } from 'react-icons/hi2';

const FilterBar = ({ filters, onChange }) => {
  const handle = (key, value) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <div className="filter-bar">
      <div className="search-box">
        <HiMagnifyingGlass className="search-icon" />
        <input
          type="text"
          placeholder="Search tasks..."
          value={filters.search || ''}
          onChange={(e) => handle('search', e.target.value)}
        />
      </div>

      <select value={filters.status || 'all'} onChange={(e) => handle('status', e.target.value)}>
        <option value="all">All Status</option>
        <option value="pending">Pending</option>
        <option value="in-progress">In Progress</option>
        <option value="done">Done</option>
      </select>

      <select value={filters.priority || 'all'} onChange={(e) => handle('priority', e.target.value)}>
        <option value="all">All Priority</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <select value={filters.sort || 'createdAt'} onChange={(e) => handle('sort', e.target.value)}>
        <option value="createdAt">Newest First</option>
        <option value="dueDate">Due Date</option>
        <option value="priority">Priority</option>
        <option value="title">Title A-Z</option>
      </select>
    </div>
  );
};

export default FilterBar;
