import { Link } from "react-router-dom";

// A big number with a label. Pass `to` to make the whole card a link.
export default function StatCard({ value, label, to }) {
  const inner = (
    <>
      <b>{value}</b>
      <span>{label}</span>
    </>
  );
  return to ? <Link className="stat" to={to}>{inner}</Link> : <div className="stat">{inner}</div>;
}
