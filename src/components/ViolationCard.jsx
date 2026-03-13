import { useState } from 'react';

const impactColors = {
  critical: { color: '#dc2626', bg: 'rgba(220, 38, 38, 0.08)', border: 'rgba(220, 38, 38, 0.2)' },
  serious: { color: '#ea580c', bg: 'rgba(234, 88, 12, 0.08)', border: 'rgba(234, 88, 12, 0.2)' },
  moderate: { color: '#d97706', bg: 'rgba(217, 119, 6, 0.08)', border: 'rgba(217, 119, 6, 0.2)' },
  minor: { color: '#2563eb', bg: 'rgba(37, 99, 235, 0.08)', border: 'rgba(37, 99, 235, 0.2)' },
};

const ViolationCard = ({ violation }) => {
  const [expanded, setExpanded] = useState(false);
  const style = impactColors[violation.impact] || impactColors.minor;

  return (
    <div className="violation-card" style={{ borderLeftColor: style.color }}>
      <div className="violation-header" onClick={() => setExpanded(!expanded)}>
        <div className="violation-info">
          <span
            className="impact-badge"
            style={{ color: style.color, background: style.bg }}
          >
            {violation.impact}
          </span>
          <h4 className="violation-title">{violation.help}</h4>
        </div>
        <div className="violation-meta">
          <span className="violation-count">{violation.count} element{violation.count !== 1 ? 's' : ''}</span>
          <span className={`expand-icon ${expanded ? 'expanded' : ''}`}>&#9662;</span>
        </div>
      </div>

      <p className="violation-description">{violation.description}</p>

      {violation.wcagTags.length > 0 && (
        <div className="wcag-tags">
          {violation.wcagTags.map((tag, i) => (
            <span className="wcag-tag" key={i}>{tag.toUpperCase().replace('WCAG', 'WCAG ')}</span>
          ))}
        </div>
      )}

      {expanded && (
        <div className="violation-details">
          <div className="affected-elements">
            <h5>Affected Elements:</h5>
            {violation.nodes.slice(0, 5).map((node, i) => (
              <div className="element-item" key={i}>
                <code className="element-html">{node.html}</code>
                {node.failureSummary && (
                  <p className="failure-summary">{node.failureSummary}</p>
                )}
              </div>
            ))}
            {violation.nodes.length > 5 && (
              <p className="more-elements">+ {violation.nodes.length - 5} more elements</p>
            )}
          </div>
          {violation.helpUrl && (
            <a
              href={violation.helpUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="learn-more-link"
            >
              Learn how to fix this →
            </a>
          )}
        </div>
      )}
    </div>
  );
};

export default ViolationCard;
