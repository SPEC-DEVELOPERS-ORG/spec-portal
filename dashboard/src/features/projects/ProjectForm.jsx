import { useState } from "react";
import Button from "../../components/common/Button";
import Card from "../../components/Card";
import Field from "../../components/common/Field";
import { DIVISIONS } from "../../config/divisions";
import { PROJECT_STATUS } from "../../config/projects";
import { validProjectUrl } from "../../utils/projectLinks";

const EMPTY = { name: "", description: "", status: "open", skills: "", website: "" };

// `divisions` lets a division lead use only their own division.
export default function ProjectForm({ onCreate, divisions = DIVISIONS }) {
  const [form, setForm] = useState({ ...EMPTY, division: divisions[0].id });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Enter a name.";
    if (!form.description.trim()) next.description = "Add a short description.";
    const liveDemo = validProjectUrl(form.website);
    if (form.website.trim() && !liveDemo) next.website = "Enter a valid HTTPS live demo URL.";
    setErrors(next);
    setMessage("");
    if (Object.keys(next).length) return;

    setBusy(true);
    try {
      await onCreate({
        ...form,
        name: form.name.trim(),
        description: form.description.trim(),
        website: liveDemo,
        skills: form.skills.split(",").map((s) => s.trim()).filter(Boolean),
      });
      setForm({ ...EMPTY, division: divisions[0].id });
      setMessage("Project added.");
    } catch (err) {
      setMessage(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card>
      <form onSubmit={submit} noValidate>
        <div className="form-grid two">
          <Field label="Name" error={errors.name}><input className="field" value={form.name} onChange={set("name")} /></Field>
          <Field label="Division">
            <select className="field" value={form.division} onChange={set("division")}>
              {divisions.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
          </Field>
          <Field label="Status">
            <select className="field" value={form.status} onChange={set("status")}>
              {PROJECT_STATUS.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </Field>
          <Field label="Skills needed (comma separated)"><input className="field" value={form.skills} onChange={set("skills")} /></Field>
        </div>
        <div className="form-grid" style={{ marginTop: 12 }}>
          <Field label="Short description" error={errors.description}><input className="field" value={form.description} onChange={set("description")} /></Field>
          <Field label="Live demo URL (optional)" error={errors.website}><input className="field" type="url" placeholder="https://your-project.example" value={form.website} onChange={set("website")} /></Field>
        </div>
        <div className="form-actions">
          <Button disabled={busy}>{busy ? "Adding…" : "Add project"}</Button>
          {message && <span role="status" className="muted" style={{ alignSelf: "center" }}>{message}</span>}
        </div>
      </form>
    </Card>
  );
}
