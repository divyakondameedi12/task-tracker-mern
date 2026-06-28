export default function StatsBar({ stats }) {
  if (!stats) return null;

  const items = [
    { label: "Total", value: stats.total, color: "var(--accent)", icon: "📋" },
    { label: "To Do", value: stats.todo, color: "#64748b", icon: "⏳" },
    { label: "In Progress", value: stats.inProgress, color: "#f59e0b", icon: "⚡" },
    { label: "Completed", value: stats.completed, color: "#10b981", icon: "✅" },
    { label: "High Priority", value: stats.highPriority, color: "#ef4444", icon: "🔴" },
  ];

  const completionPct = stats.total > 0
    ? Math.round((stats.completed / stats.total) * 100)
    : 0;

  return (
    <div className="stats-section">
      <div className="stats-grid">
        {items.map((item) => (
          <div key={item.label} className="stat-card">
            <span className="stat-icon">{item.icon}</span>
            <span className="stat-value" style={{ color: item.color }}>
              {item.value}
            </span>
            <span className="stat-label">{item.label}</span>
          </div>
        ))}
      </div>

      {stats.total > 0 && (
        <div className="progress-section">
          <div className="progress-header">
            <span>Overall Progress</span>
            <span className="progress-pct">{completionPct}%</span>
          </div>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${completionPct}%` }}
              role="progressbar"
              aria-valuenow={completionPct}
              aria-valuemin={0}
              aria-valuemax={100}
            />
          </div>
        </div>
      )}
    </div>
  );
}
