export default function StatCard({ title, value, description, actions }) {
  return (
    <article className="card stat-card">
      <div className="section-label">{title}</div>
      <strong className="stat-value">{value}</strong>
      <p className="muted">{description}</p>
      {actions ? <div className="inline-actions">{actions}</div> : null}
    </article>
  );
}