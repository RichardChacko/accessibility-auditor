const StatsCards = ({ results }) => {
  const stats = [
    {
      label: 'Total Issues',
      value: results.totalViolations,
      icon: '⚠️',
      color: '#dc2626',
    },
    {
      label: 'Affected Elements',
      value: results.totalAffectedElements,
      icon: '🔍',
      color: '#ea580c',
    },
    {
      label: 'Rules Passed',
      value: results.totalPasses,
      icon: '✅',
      color: '#059669',
    },
    {
      label: 'Needs Review',
      value: results.totalIncomplete,
      icon: '📋',
      color: '#d97706',
    },
  ];

  return (
    <div className="stats-cards">
      {stats.map((stat, i) => (
        <div className="stat-card" key={i}>
          <span className="stat-icon">{stat.icon}</span>
          <div className="stat-info">
            <span className="stat-value" style={{ color: stat.color }}>{stat.value}</span>
            <span className="stat-label">{stat.label}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;
