import "./common.css";

// <Table head={["Name", "Division"]}>{rows as <tr>}</Table>
export default function Table({ head, children }) {
  return (
    <div className="table-wrap">
      <table>
        <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}
