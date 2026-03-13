const ScoreGauge = ({ score }) => {
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const getColor = (s) => {
    if (s >= 90) return '#059669';
    if (s >= 70) return '#d97706';
    if (s >= 50) return '#ea580c';
    return '#dc2626';
  };

  const getLabel = (s) => {
    if (s >= 90) return 'Excellent';
    if (s >= 70) return 'Needs Work';
    if (s >= 50) return 'Poor';
    return 'Critical';
  };

  const color = getColor(score);

  return (
    <div className="score-gauge">
      <svg width="180" height="180" viewBox="0 0 180 180">
        <circle
          cx="90"
          cy="90"
          r={radius}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth="12"
        />
        <circle
          cx="90"
          cy="90"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="12"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 90 90)"
          style={{ transition: 'stroke-dashoffset 1s ease-out' }}
        />
        <text x="90" y="82" textAnchor="middle" fontSize="36" fontWeight="700" fill="#1e293b">
          {score}
        </text>
        <text x="90" y="108" textAnchor="middle" fontSize="14" fontWeight="500" fill={color}>
          {getLabel(score)}
        </text>
      </svg>
      <p className="score-caption">Accessibility Score</p>
    </div>
  );
};

export default ScoreGauge;
