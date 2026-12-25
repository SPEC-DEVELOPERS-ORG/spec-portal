import { useState } from "react";
import Button from "../../components/common/Button";
import Card from "../../components/Card";
import Field from "../../components/common/Field";
import {
  addMenteePlanStep,
  escalateMentee,
  recommendMenteeForTeam,
  setMenteePlanStep,
  updateMenteeGoal,
} from "../../services/mentor";

const today = () => new Date().toISOString().slice(0, 10);

export default function MenteeDevelopment({ mentee, onUpdate }) {
  const [goal, setGoal] = useState(mentee.goals ?? "");
  const [plan, setPlan] = useState(mentee.plan ?? []);
  const [step, setStep] = useState("");
  const [note, setNote] = useState("");
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [readiness, setReadiness] = useState(mentee.readiness ?? null);
  const [escalated, setEscalated] = useState(mentee.escalated ?? null);

  async function saveGoal(event) {
    event.preventDefault();
    setError(""); setMessage("");
    if (!goal.trim()) return setError("Enter a learning goal.");
    setBusy("goal");
    try {
      await updateMenteeGoal(mentee.id, goal.trim());
      onUpdate({ goals: goal.trim() });
      setMessage("Learning goal saved.");
    } catch (saveError) { setError(saveError.message); }
    finally { setBusy(""); }
  }

  async function addStep(event) {
    event.preventDefault();
    setError(""); setMessage("");
    if (!step.trim()) return setError("Enter a learning step.");
    setBusy("step");
    try {
      const result = await addMenteePlanStep(mentee.id, step.trim());
      const nextPlan = [...plan, result.step ?? { id: Date.now(), text: step.trim(), done: false }];
      setPlan(nextPlan); onUpdate({ plan: nextPlan }); setStep(""); setMessage("Learning step added.");
    } catch (saveError) { setError(saveError.message); }
    finally { setBusy(""); }
  }

  async function toggleStep(item, done) {
    setError(""); setMessage(""); setBusy(`step-${item.id}`);
    try {
      await setMenteePlanStep(mentee.id, item.id, done);
      const nextPlan = plan.map((entry) => entry.id === item.id ? { ...entry, done } : entry);
      setPlan(nextPlan); onUpdate({ plan: nextPlan });
    } catch (saveError) { setError(saveError.message); }
    finally { setBusy(""); }
  }

  async function submitReadiness(event) {
    event.preventDefault();
    setError(""); setMessage("");
    if (!note.trim()) return setError("Add a note for the Division Head.");
    setBusy("readiness");
    try {
      const result = await recommendMenteeForTeam(mentee.id, note.trim());
      const record = result?.readiness ?? { date: result?.date ?? today(), note: result?.note ?? note.trim() };
      setReadiness(record); onUpdate({ readiness: record }); setMessage("Recommendation sent to the Division Head.");
    } catch (saveError) { setError(saveError.message); }
    finally { setBusy(""); }
  }

  async function submitEscalation(event) {
    event.preventDefault();
    setError(""); setMessage("");
    if (!reason.trim()) return setError("Enter a reason for escalation.");
    setBusy("escalation");
    try {
      const result = await escalateMentee(mentee.id, reason.trim());
      const record = result?.escalated ?? { date: result?.date ?? today(), reason: result?.reason ?? reason.trim() };
      setEscalated(record); onUpdate({ escalated: record }); setMessage("Escalation sent to the Division Head.");
    } catch (saveError) { setError(saveError.message); }
    finally { setBusy(""); }
  }

  return (
    <div className="mentor-development-grid">
      <Card>
        <h2 className="section">Learning plan</h2>
        <form onSubmit={saveGoal} noValidate>
          <Field label="Learning goal"><textarea className="field" value={goal} onChange={(event) => setGoal(event.target.value)} /></Field>
          <div className="form-actions"><Button disabled={busy !== ""}>{busy === "goal" ? "Saving…" : "Save goal"}</Button></div>
        </form>
        <ul className="mentor-plan-list">
          {plan.map((item) => (
            <li key={item.id}>
              <label><input type="checkbox" checked={Boolean(item.done)} disabled={busy !== ""} onChange={(event) => toggleStep(item, event.target.checked)} /> <span>{item.text}</span></label>
            </li>
          ))}
        </ul>
        {plan.length === 0 && <p className="muted">No learning steps recorded yet.</p>}
        <form onSubmit={addStep} noValidate>
          <Field label="Add a learning step"><input className="field" value={step} onChange={(event) => setStep(event.target.value)} /></Field>
          <div className="form-actions"><Button variant="outline" disabled={busy !== ""}>{busy === "step" ? "Adding…" : "Add step"}</Button></div>
        </form>
      </Card>

      <Card>
        <h2 className="section">Readiness and escalation</h2>
        <section className="mentor-action-section">
          <h3>Recommend for a project team</h3>
          {readiness ? <p role="status">Recommended on {readiness.date}. {readiness.note}</p> : (
            <form onSubmit={submitReadiness} noValidate>
              <Field label="Note for the Division Head"><textarea className="field" value={note} onChange={(event) => setNote(event.target.value)} /></Field>
              <div className="form-actions"><Button disabled={busy !== ""}>{busy === "readiness" ? "Sending…" : "Send recommendation"}</Button></div>
            </form>
          )}
        </section>
        <section className="mentor-action-section">
          <h3>Escalate to the Division Head</h3>
          {escalated ? <p role="status">Escalated on {escalated.date}.</p> : (
            <form onSubmit={submitEscalation} noValidate>
              <Field label="Reason for escalation"><textarea className="field" value={reason} onChange={(event) => setReason(event.target.value)} /></Field>
              <div className="form-actions"><Button variant="outline" disabled={busy !== ""}>{busy === "escalation" ? "Sending…" : "Escalate"}</Button></div>
            </form>
          )}
        </section>
        {error && <p className="error" role="alert">{error}</p>}
        {message && <p className="muted" role="status">{message}</p>}
      </Card>
    </div>
  );
}
