// empty state component
function EmptyState({ title, message }) {
  return (
    <div className="empty-state">
      <h3 className="empty-title">{title}</h3>
      <p>{message}</p>
    </div>
  );
}

export default EmptyState;