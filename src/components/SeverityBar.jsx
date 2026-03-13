const severityConfig = {
  critical: { color: '#dc2626', bg: 'rgba(220, 38, 38, 0.08)', label: 'Critical' },
  serious: { color: '#ea580c', bg: 'rgba(234, 88, 12, 0.08)', label: 'Serious' },
  moderate: { color: '#d97706', bg: 'rgba(217, 119, 6, 0.08)', label: 'Moderate' },
  minor: { color: '#2563eb', bg: 'rgba(37, 99, 235, 0.08)', label: 'Minor' },
};

const SeverityBar = ({ bySeverity, total }) => {
  return (
    <div className="severity-bar-container">
      <h3 className="panel-title">Issues by Severity</h3>
      <div className="severity-list">
        {Object.entries(severityConfig).map(([key, config]) => {
          const count = bySeverity[key] || 0;
          const percent = total > 0 ? Math.round((count / total) * 100) : 0;
          return (
            <div className="severity-item" key={key}>
              <div className="severity-header">
                <span className="severity-dot" style={{ background: config.color }}></span>
                <span className="severity-label">{config.label}</span>
                <span className="severity-count" style={{ color: config.color }}>{count}</span>
              </div>
              <div className="severity-track">
                <div
                  className="severity-fill"
                  style={{
                    width: `${percent}%`,
                    background: config.color,
                  }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SeverityBar;
