import { useMemo, useState } from "react";
import Avatar from "../../components/Avatar";
import Card from "../../components/Card";
import EmptyState from "../../components/common/EmptyState";
import Table from "../../components/common/Table";
import Tag from "../../components/common/Tag";
import { DIVISIONS, divisionName } from "../../config/divisions";
import { formatDate } from "../../utils/format";

// `divisions` lets the Division Lead page reuse this table with one division only.
export default function MemberTable({ members, showDivision = true }) {
  const [query, setQuery] = useState("");
  const [division, setDivision] = useState("all");

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return members.filter(
      (m) =>
        (division === "all" || m.division === division) &&
        (!q || m.name.toLowerCase().includes(q) || m.skills.some((s) => s.toLowerCase().includes(q)))
    );
  }, [members, query, division]);

  return (
    <Card>
      <div className="toolbar">
        <input className="field" type="search" placeholder="Search by name or skill" aria-label="Search members" value={query} onChange={(e) => setQuery(e.target.value)} />
        {showDivision && (
          <select className="field" aria-label="Filter by division" value={division} onChange={(e) => setDivision(e.target.value)}>
            <option value="all">All divisions</option>
            {DIVISIONS.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
        )}
      </div>

      {shown.length === 0 ? (
        <EmptyState title="No members found" text="Try a different search or division." />
      ) : (
        <Table head={["Name", ...(showDivision ? ["Division"] : []), "Skills", "Level", "Joined"]}>
          {shown.map((m) => (
            <tr key={m.id}>
              <td><span className="row-main" style={{ alignItems: "center" }}><Avatar name={m.name} size={32} />{m.name}</span></td>
              {showDivision && <td><Tag outline>{divisionName(m.division)}</Tag></td>}
              <td>{m.skills.slice(0, 3).map((s) => <Tag key={s}>{s}</Tag>)}</td>
              <td>{m.level}</td>
              <td>{formatDate(m.joined)}</td>
            </tr>
          ))}
        </Table>
      )}
    </Card>
  );
}
