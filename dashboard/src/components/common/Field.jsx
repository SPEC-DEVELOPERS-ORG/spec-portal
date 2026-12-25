import "./forms.css";

// <Field label="Title"><input className="field" ... /></Field>
export default function Field({ label, error, children }) {
  return (
    <label className="form-field">
      <span>{label}</span>
      {children}
      {error && <small className="error" role="alert">{error}</small>}
    </label>
  );
}
