import { useEffect, useState } from "react";
import Avatar from "../../components/Avatar";
import Button from "../../components/common/Button";
import Card from "../../components/Card";
import EmptyState from "../../components/common/EmptyState";
import { getProjectMembers } from "../../services/division";

// onSave(projectId, memberIds) must return a promise.
export default function ProjectAssign({ projects, members, onSave }) {
  const [projectId, setProjectId] = useState(projects[0]?.id ?? "");
  const [selected, setSelected] = useState([]);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (projectId === "") return;
    let alive = true;
    getProjectMembers(Number(projectId)).then((ids) => alive && setSelected(ids));
    return () => { alive = false; };
  }, [projectId]);

  const toggle = (id) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  async function save() {
    setBusy(true);
    try {
      await onSave(Number(projectId), selected);
      setMessage(`Saved. ${selected.length} members are on this project.`);
    } catch (e) {
      setMessage(e.message);
    } finally {
      setBusy(false);
    }
  }

  if (!projects.length) return <Card><EmptyState title="No projects yet" text="Create a project first, then assign members." /></Card>;

  return (
    <Card>
      <label className="form-field">
        <span>Project</span>
        <select
          className="field"
          value={projectId}
          onChange={(e) => {
            setProjectId(e.target.value);
            setMessage("");
          }}
        >
          {projects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
      </label>

      <p className="muted">Tick the members who work on this project.</p>
      {members.map((m) => (
        <label className="member-line" key={m.id}>
          <span className="row-main" style={{ alignItems: "center" }}>
            <input type="checkbox" checked={selected.includes(m.id)} onChange={() => toggle(m.id)} aria-label={`Assign ${m.name}`} />
            <Avatar name={m.name} size={32} />{m.name}
          </span>
          <small className="muted">{m.skills.slice(0, 3).join(", ")}</small>
        </label>
      ))}

      <div className="form-actions">
        <Button disabled={busy} onClick={save}>{busy ? "Saving…" : "Save members"}</Button>
        {message && <span role="status" className="muted" style={{ alignSelf: "center" }}>{message}</span>}
      </div>
    </Card>
  );
}
