// rows = [{ name: "Development", value: 34 }, ...]
export default function BarList({ rows }) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  return (
    <div>
      {rows.map((r) => (
        <div className="bar-row" key={r.name}>
          <span>{r.name}</span>
          <div className="track" role="img" aria-label={`${r.name}: ${r.value}`}>
            <div style={{ width: `${(r.value / max) * 100}%` }} />
          </div>
          <b>{r.value}</b>
        </div>
      ))}
    </div>
  );
}
