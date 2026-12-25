import { useState } from "react";
import Button from "../../components/common/Button";
import Card from "../../components/Card";
import Field from "../../components/common/Field";
import { AUDIENCES, EVENT_TYPES } from "../../config/events";

const EMPTY = { title: "", date: "", place: "", type: "workshop", division: "all" };

// onCreate(data) must return a promise. `audiences` lets a division lead see only their own division.
export default function EventForm({ onCreate, audiences = AUDIENCES }) {
  const [form, setForm] = useState({ ...EMPTY, division: audiences[0].id });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    const next = {};
    if (!form.title.trim()) next.title = "Enter a title.";
    if (!form.date) next.date = "Choose a date.";
    if (!form.place.trim()) next.place = "Enter a place.";
    setErrors(next);
    setMessage("");
    if (Object.keys(next).length) return;

    setBusy(true);
    try {
      await onCreate({ ...form, title: form.title.trim(), place: form.place.trim() });
      setForm({ ...EMPTY, division: audiences[0].id });
      setMessage("Event added.");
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
          <Field label="Title" error={errors.title}><input className="field" value={form.title} onChange={set("title")} /></Field>
          <Field label="Date" error={errors.date}><input className="field" type="date" value={form.date} onChange={set("date")} /></Field>
          <Field label="Place" error={errors.place}><input className="field" value={form.place} onChange={set("place")} /></Field>
          <Field label="Type">
            <select className="field" value={form.type} onChange={set("type")}>
              {EVENT_TYPES.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </Field>
          <Field label="For">
            <select className="field" value={form.division} onChange={set("division")}>
              {audiences.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
            </select>
          </Field>
        </div>
        <div className="form-actions">
          <Button disabled={busy}>{busy ? "Adding…" : "Add event"}</Button>
          {message && <span role="status" className="muted" style={{ alignSelf: "center" }}>{message}</span>}
        </div>
      </form>
    </Card>
  );
}
