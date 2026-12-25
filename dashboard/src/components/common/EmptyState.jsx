import "./common.css";

export default function EmptyState({ title, text }) {
  return (
    <div className="empty">
      <b>{title}</b>
      {text}
    </div>
  );
}

