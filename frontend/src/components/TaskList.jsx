import { LABELS } from "../constants/appConstants";
import EmptyState from "./EmptyState";
import TaskCard from "./TaskCard";

// isFiltered
function TaskList({ tasks, isFiltered, onEdit, onDelete, onToggleStatus }) {
  // no tasks
  if (tasks.length === 0) {
    return (
      <EmptyState
        title={isFiltered ? LABELS.noResultsTitle : LABELS.emptyTitle}
        message={isFiltered ? LABELS.noResultsMessage : LABELS.emptyMessage}
      />
    );
  }

  return (
    <section>
      <h2 className="section-title">{LABELS.tasksHeading}</h2>
      <div className="task-list">
        {tasks.map((task) => (
          <TaskCard
            key={task._id}
            task={task}
            onEdit={onEdit}
            onDelete={onDelete}
            onToggleStatus={onToggleStatus}
          />
        ))}
      </div>
    </section>
  );
}

export default TaskList;