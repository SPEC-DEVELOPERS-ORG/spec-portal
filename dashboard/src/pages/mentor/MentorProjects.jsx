import { useState } from "react";
import PageBanner from "../../components/common/PageBanner";
import SectionTabs from "../../components/common/SectionTabs";
import Button from "../../components/common/Button";
import Card from "../../components/Card";
import EmptyState from "../../components/common/EmptyState";
import Field from "../../components/common/Field";
import ProgressBar from "../../components/common/ProgressBar";
import Tag from "../../components/common/Tag";
import { divisionName } from "../../config/divisions";
import useFetch from "../../hooks/useFetch";
import { addProjectFeedback, getMentorProjects, setMilestone } from "../../services/mentor";
import { formatDate } from "../../utils/format";

const TABS = [
  { label: "View Projects", to: "/mentor/projects" },
  { label: "Project Progress", to: "/mentor/projects/progress" },
  { label: "Project Feedback", to: "/mentor/projects/feedback" },
];
const TITLES = { view: "View Projects", progress: "Project Progress", feedback: "Project Feedback" };

// tab: "view" | "progress" | "feedback"
export default function MentorProjects({ tab = "view" }) {
  const projects = useFetch(getMentorProjects);
  const [selected, setSelected] = useState("");
  const [text, setText] = useState("");
  const [message, setMessage] = useState("");
  const [feedbackError, setFeedbackError] = useState("");
  const [actionError, setActionError] = useState("");
  const [busy, setBusy] = useState(false);

  const list = projects.data ?? [];
  const current = list.find((p) => String(p.id) === String(selected)) ?? list[0];

  async function toggle(p, m) {
    setActionError("");
    try { await setMilestone(p.id, m.id, !m.done); projects.reload(); }
    catch (error) { setActionError(error.message || "Could not update this milestone."); }
  }

  async function sendFeedback(e) {
    e.preventDefault();
    if (!text.trim()) return setFeedbackError("Write feedback for the team.");
    setBusy(true);
    setMessage("");
    setFeedbackError("");
    try {
      await addProjectFeedback(current.id, text.trim());
      setText("");
      setMessage("Feedback sent to the team.");
      projects.reload();
    } catch (err) {
      setFeedbackError(err.message || "Could not send project feedback.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageBanner title={TITLES[tab]} subtitle="Projects you guide. Review their progress and give feedback." chips={[`${list.length} projects`]} />
      <SectionTabs tabs={TABS} />
      {projects.loading && !projects.data && <p className="muted">Loading…</p>}
      {projects.error && <p className="error" role="alert">{projects.error}</p>}
      {actionError && <p className="error" role="alert">{actionError}</p>}
      {projects.data && list.length === 0 && <Card><EmptyState title="No projects assigned" text="Projects you supervise appear here." /></Card>}

      {tab === "view" && list.map((p) => (
        <Card key={p.id} style={{ marginBottom: 12 }}>
          <h3>{p.name} <Tag outline>{divisionName(p.division)}</Tag></h3>
          <p className="muted">{p.description}</p>
          <div>{(p.members ?? []).map((m) => <Tag key={m.id}>{m.name}</Tag>)}</div>
          <div style={{ marginTop: 8 }}><ProgressBar value={p.progress} label={`${p.name} progress`} /> <small className="muted">{p.progress}% done</small></div>
        </Card>
      ))}

      {tab === "progress" && list.map((p) => (
        <Card key={p.id} style={{ marginBottom: 12 }}>
          <h3>{p.name}</h3>
          <div style={{ margin: "8px 0" }}><ProgressBar value={p.progress} label={`${p.name} progress`} /> <small className="muted">{p.progress}% done</small></div>
          {(p.milestones ?? []).map((m) => (
            <label className="member-line" key={m.id}>
              <span className="row-main" style={{ alignItems: "center" }}>
                <input type="checkbox" checked={m.done} onChange={() => toggle(p, m)} aria-label={`${p.name}: ${m.title}`} />
                {m.title}
              </span>
            </label>
          ))}
        </Card>
      ))}

      {tab === "feedback" && current && (
        <Card>
          <label className="form-field">
            <span>Project</span>
            <select className="field" value={current.id} onChange={(e) => { setSelected(e.target.value); setMessage(""); }}>
              {list.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </label>
          <form onSubmit={sendFeedback} noValidate style={{ marginTop: 12 }}>
            <Field label="New feedback for the team" error={feedbackError}><textarea className="field" value={text} onChange={(e) => { setText(e.target.value); setFeedbackError(""); }} /></Field>
            <div className="form-actions">
              <Button disabled={busy}>{busy ? "Sending…" : "Send feedback"}</Button>
              {message && <span role="status" className="muted" style={{ alignSelf: "center" }}>{message}</span>}
            </div>
          </form>
          <h3 style={{ marginTop: 18 }}>Earlier feedback</h3>
          {(current.feedback ?? []).length === 0 && <p className="muted">None yet.</p>}
          {(current.feedback ?? []).map((f) => (
            <div className="event-row" key={f.id}><div className="event-date">{formatDate(f.date)}</div><div>{f.text}</div></div>
          ))}
        </Card>
      )}
    </>
  );
}
