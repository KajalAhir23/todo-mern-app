import { LABELS } from "../constants/appConstants";
import { STATUS } from "../constants/taskConstants";

function SummaryCards({ tasks }) {
  // counts using tasks 
  const total = tasks.length;
  const pending = tasks.filter((t) => t.status === STATUS.PENDING).length;
  const completed = tasks.filter((t) => t.status === STATUS.COMPLETED).length;

  // three cards data
  const cards = [
    { key: "total", label: LABELS.totalTasks, value: total },
    { key: "pending", label: LABELS.pendingTasks, value: pending },
    { key: "completed", label: LABELS.completedTasks, value: completed },
  ];

  return (
    <section className="summary">
      {cards.map((card) => (
        <div key={card.key} className={`summary-card summary-${card.key}`}>
          <p className="summary-label">{card.label}</p>
          <p className="summary-value">{card.value}</p>
        </div>
      ))}
    </section>
  );
}

export default SummaryCards;