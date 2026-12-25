import { useState } from "react";
import Button from "./Button";
import Card from "../Card";
import Field from "./Field";

// fields: [{ name, label, type?: "text"|"date"|"time"|"url"|"number"|"textarea"|"select", required?, options?: [{ id, name }], placeholder? }]
// onSubmit(values) must return a promise.
export default function SimpleForm({ fields, onSubmit, submitLabel = "Save", successText = "Saved." }) {
const empty = () =>
  Object.fromEntries(
    fields.map((f) => [
      f.name,
      f.type === "select" ? (f.options?.[0]?.id ?? "") : "",
    ])
  );
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [submitError, setSubmitError] = useState("");

  const set = (name) => (e) => setValues((v) => ({ ...v, [name]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    const next = {};
    fields.forEach((f) => {
      if (f.required && !String(values[f.name]).trim()) next[f.name] = `Enter ${f.label.toLowerCase()}.`;
      if (f.type === "url" && String(values[f.name]).trim() && !next[f.name]) {
        try {
          const url = new URL(String(values[f.name]).trim());
          if (!["http:", "https:"].includes(url.protocol)) throw new Error("invalid protocol");
        } catch {
          next[f.name] = `Enter a valid ${f.label.toLowerCase()} using http or https.`;
        }
      }
    });
    setErrors(next);
    setMessage("");
    setSubmitError("");
    if (Object.keys(next).length) return;

    setBusy(true);
    try {
      await onSubmit(Object.fromEntries(Object.entries(values).map(([k, v]) => [k, typeof v === "string" ? v.trim() : v])));
      setValues(empty());
      setMessage(successText);
    } catch (err) {
      setSubmitError(err.message || "Could not save this information.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card>
      <form onSubmit={submit} noValidate>
        <div className="form-grid two">
          {fields.map((f) => (
            <Field key={f.name} label={f.label} error={errors[f.name]}>
              {f.type === "textarea" ? (
                <textarea className="field" value={values[f.name]} onChange={set(f.name)} placeholder={f.placeholder} />
              ) : f.type === "select" ? (
                <select className="field" value={values[f.name]} onChange={set(f.name)}>
{(f.options ?? []).map((o) => (
  <option key={o.id} value={o.id}>{o.name}</option>
))}
                </select>
              ) : (
                <input className="field" type={f.type || "text"} value={values[f.name]} onChange={set(f.name)} placeholder={f.placeholder} />
              )}
            </Field>
          ))}
        </div>
        <div className="form-actions">
          <Button disabled={busy}>{busy ? "Saving…" : submitLabel}</Button>
          {message && <span role="status" className="muted" style={{ alignSelf: "center" }}>{message}</span>}
        </div>
        {submitError && <p className="error" role="alert">{submitError}</p>}
      </form>
    </Card>
  );
}
