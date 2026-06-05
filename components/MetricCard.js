export default function MetricCard({ value, label, highlight }) {
  return (
    <div className="card">
      <p className="metric-value">{value}</p>
      <p className="metric-label">{label}</p>
      {highlight ? <p style={{ marginTop: '12px', color: '#475569' }}>{highlight}</p> : null}
    </div>
  );
}
