const StatsBar = ({ stats }) => {
  if (!stats) return null;

  const items = [
    { label: 'Total', value: stats.total, color: '#6366f1' },
    { label: 'Pending', value: stats.pending, color: '#f59e0b' },
    { label: 'In Progress', value: stats.inProgress, color: '#3b82f6' },
    { label: 'Completed', value: stats.done, color: '#22c55e' }
  ];

  return (
    <div className="stats-bar">
      {items.map(item => (
        <div className="stat-card" key={item.label}>
          <span className="stat-value" style={{ color: item.color }}>{item.value}</span>
          <span className="stat-label">{item.label}</span>
        </div>
      ))}
    </div>
  );
};

export default StatsBar;
