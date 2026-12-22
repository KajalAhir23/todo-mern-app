import { LABELS } from "../constants/appConstants";
import { STATUS } from "../constants/taskConstants";
import formatDate from "../utils/formatDate";

function TaskCard({ task, onEdit, onDelete, onToggleStatus }) {
  const isCompleted = task.status === STATUS.COMPLETED;

  return (
    <article className={`task-card ${isCompleted ? "task-completed" : ""}`}>
      <div className="task-top">
        <h3 className="task-title">{task.title}</h3>
        <div className="task-badges">
          {/* class priority-high, status-pending */}
          <span className={`badge priority-${task.priority.toLowerCase()}`}>
            {task.priority}
          </span>
          <span className={`badge status-${task.status.toLowerCase()}`}>
            {task.status}
          </span>
        </div>
      </div>

      {}
      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      <p className="task-due">
        {LABELS.due} {task.dueDate ? formatDate(task.dueDate) : LABELS.noDueDate}
      </p>

      <div className="task-actions">
        <button className="btn btn-outline" onClick={() => onEdit(task)}>
          {LABELS.edit}
        </button>
        <button className="btn btn-outline" onClick={() => onToggleStatus(task)}>
          {isCompleted ? LABELS.markPending : LABELS.markComplete}
        </button>
        <button className="btn btn-danger" onClick={() => onDelete(task)}>
          {LABELS.delete}
        </button>
      </div>
    </article>
  );
}

export default TaskCard;