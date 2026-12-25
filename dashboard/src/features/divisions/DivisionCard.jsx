import { useState } from "react";
import Button from "../../components/common/Button";
import Card from "../../components/Card";
import Avatar from "../../components/Avatar";
import Tag from "../../components/common/Tag";
import { divisionName } from "../../config/divisions";
import { getMembers } from "../../services/members";

// onAssign(divisionId, member) must return a promise.
export default function DivisionCard({ division: d, onAssign }) {
  const [editing, setEditing] = useState(false);
  const [candidates, setCandidates] = useState([]);
  const [choice, setChoice] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function startEdit() {
    setEditing(true);
    setError("");
    try {
      const list = await getMembers({ division: d.id });
      setCandidates(list);
      setChoice(String(d.lead.id));
    } catch (e) {
      setError(e.message);
    }
  }

  async function save() {
    const member = candidates.find((m) => String(m.id) === choice);
    if (!member) return;
    setBusy(true);
    setError("");
    try {
      await onAssign(d.id, member);
      setEditing(false);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card>
      <h3>{divisionName(d.id)} Division</h3>
      <p className="muted">{d.description}</p>

      <div className="row-main" style={{ alignItems: "center", margin: "8px 0" }}>
        <Avatar name={d.lead.name} size={32} />
        <div><small className="muted">Division lead</small><br /><b>{d.lead.name}</b></div>
      </div>

      <div><Tag>{d.members} members</Tag><Tag>{d.mentors} mentors</Tag><Tag>{d.projects} projects</Tag></div>

      {editing ? (
        <div style={{ marginTop: 12 }}>
          <label className="form-field">
            <span>New lead</span>
            <select className="field" value={choice} onChange={(e) => setChoice(e.target.value)}>
              {candidates.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
            </select>
          </label>
          {error && <p className="error" role="alert">{error}</p>}
          <div className="actions" style={{ marginTop: 10 }}>
            <Button size="sm" disabled={busy || !choice} onClick={save}>{busy ? "Saving…" : "Save"}</Button>
            <Button size="sm" variant="outline" disabled={busy} onClick={() => setEditing(false)}>Cancel</Button>
          </div>
        </div>
      ) : (
        <div style={{ marginTop: 12 }}>
          {error && <p className="error" role="alert">{error}</p>}
          <Button size="sm" variant="outline" onClick={startEdit}>Change lead</Button>
        </div>
      )}
    </Card>
  );
}
