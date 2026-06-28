import { format, isPast, isToday } from "date-fns";

const PRIORITY_CONFIG = {
  high: { label: "High", class: "priority-high", icon: "🔴" },
  medium: { label: "Medium", class: "priority-medium", icon: "🟡" },
  low: { label: "Low", class: "priority-low", icon: "🟢" },
};

const STATUS_OPTIONS = [
  { value: "todo", label: "To Do" },
  { value: "in-progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
];

export default function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  const priority = PRIORITY_CONFIG[task.priority] || PRIORITY_CONFIG.medium;
  const dueDate = task.dueDate ? new Date(task.dueDate) : null;
  const isOverdue = dueDate && isPast(dueDate) && task.status !== "completed" && !isToday(dueDate);
  const isDueToday = dueDate && isToday(dueDate);

  const dueDateLabel = dueDate
    ? isToday(dueDate)
      ? "Due today"
      : format(dueDate, "MMM d, yyyy")
    : null;

  return (
    <article className={`task-card ${task.status === "completed" ? "task-completed" : ""}`}>
      <div className="task-card-header">
        <div className="task-meta">
          <span className={`priority-badge ${priority.class}`}>
            {priority.icon} {priority.label}
          </span>
          {task.status === "completed" && <span className="done-badge">✓ Done</span>}
        </div>
        <div className="task-actions">
          <button
            className="icon-btn"
            onClick={() => onEdit(task)}
            aria-label="Edit task"
            title="Edit"
          >
            ✏️
          </button>
          <button
            className="icon-btn icon-btn-danger"
            onClick={() => onDelete(task._id)}
            aria-label="Delete task"
            title="Delete"
          >
            🗑️
          </button>
        </div>
      </div>

      <h3 className={`task-title ${task.status === "completed" ? "strikethrough" : ""}`}>
        {task.title}
      </h3>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      {task.tags && task.tags.length > 0 && (
        <div className="task-tags">
          {task.tags.map((tag) => (
            <span key={tag} className="tag">#{tag}</span>
          ))}
        </div>
      )}

      <div className="task-card-footer">
        {dueDateLabel && (
          <span className={`due-date ${isOverdue ? "overdue" : ""} ${isDueToday ? "due-today" : ""}`}>
            📅 {dueDateLabel}
            {isOverdue && " — Overdue"}
          </span>
        )}

        <select
          className={`status-select status-${task.status}`}
          value={task.status}
          onChange={(e) => onStatusChange(task._id, e.target.value)}
          aria-label="Change status"
        >
          {STATUS_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </article>
  );
}
