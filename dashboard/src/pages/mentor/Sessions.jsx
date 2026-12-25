import { useState } from "react";
import PageBanner from "../../components/common/PageBanner";
import SectionTabs from "../../components/common/SectionTabs";
import Button from "../../components/common/Button";
import Card from "../../components/Card";
import ConfirmButton from "../../components/common/ConfirmButton";
import EmptyState from "../../components/common/EmptyState";
import Field from "../../components/common/Field";
import SimpleForm from "../../components/common/SimpleForm";
import Tag from "../../components/common/Tag";
import useFetch from "../../hooks/useFetch";
import { cancelSession, completeSession, getMentees, getSessions, scheduleSession, toggleFollowUp } from "../../services/mentor";
import { formatDate } from "../../utils/format";

const TABS = [
  { label: "Upcoming Sessions", to: "/mentor/sessions" },
  { label: "Schedule Session", to: "/mentor/sessions/schedule" },
  { label: "Session History", to: "/mentor/sessions/history" },
];
const TITLES = { upcoming: "Upcoming Sessions", schedule: "Schedule Session", history: "Session History" };

function CompleteForm({ onSave }) {
  const [outcome, setOutcome] = useState("");
  const [followUps, setFollowUps] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    if (!outcome.trim()) return setError("Write what was agreed or discussed.");
    setBusy(true);
    setError("");
    try {
      await onSave({ outcome: outcome.trim(), followUps: followUps.split("\n").map((l) => l.trim()).filter(Boolean) });
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate style={{ marginTop: 12 }}>
      <Field label="Outcome" error={error}><textarea className="field" value={outcome} onChange={(e) => setOutcome(e.target.value)} /></Field>
      <div style={{ marginTop: 10 }}>
        <Field label="Follow-up actions (one per line)"><textarea className="field" value={followUps} onChange={(e) => setFollowUps(e.target.value)} /></Field>
      </div>
      <div className="form-actions"><Button disabled={busy}>{busy ? "Saving…" : "Complete session"}</Button></div>
    </form>
  );
}

// tab: "upcoming" | "schedule" | "history"
export default function Sessions({ tab = "upcoming" }) {
  const sessions = useFetch(getSessions);
  const mentees = useFetch(getMentees);
  const [open, setOpen] = useState(null);
  const [actionError, setActionError] = useState("");

  const upcoming = sessions.data?.filter((s) => s.status === "scheduled").sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`)) ?? [];
  const history = sessions.data?.filter((s) => s.status !== "scheduled").sort((a, b) => `${b.date} ${b.time}`.localeCompare(`${a.date} ${a.time}`)) ?? [];

  async function handleSchedule(data) {
    await scheduleSession(data);
    sessions.reload();
  }

  async function handleCancel(id) {
    setActionError("");
    try { await cancelSession(id); sessions.reload(); }
    catch (error) { setActionError(error.message || "Could not cancel this session."); }
  }

  async function handleFollowUp(sessionId, followUpId, done) {
    setActionError("");
    try { await toggleFollowUp(sessionId, followUpId, done); sessions.reload(); }
    catch (error) { setActionError(error.message || "Could not update this follow-up."); }
  }

  const fields = mentees.data && [
    { name: "menteeId", label: "Mentee", type: "select", options: [...mentees.data.map((m) => ({ id: m.id, name: m.name })), { id: "all", name: "All mentees (group session)" }] },
    { name: "date", label: "Date", type: "date", required: true },
    { name: "time", label: "Time", type: "time", required: true },
    { name: "place", label: "Place or meeting link", required: true },
    { name: "agenda", label: "Agenda", type: "textarea", placeholder: "What will you talk about?" },
  ];

  return (
    <>
      <PageBanner title={TITLES[tab]} subtitle="Meet your mentees, record outcomes, and track follow-up actions." chips={[`${upcoming.length} upcoming`, `${history.filter((s) => s.status === "completed").length} held`]} />
      <SectionTabs tabs={TABS} />
      {sessions.loading && !sessions.data && <p className="muted">Loading…</p>}
      {sessions.error && <p className="error" role="alert">{sessions.error}</p>}
      {tab === "schedule" && mentees.loading && !mentees.data && <p className="muted">Loading assigned mentees…</p>}
      {tab === "schedule" && mentees.error && <p className="error" role="alert">{mentees.error}</p>}
      {actionError && <p className="error" role="alert">{actionError}</p>}

      {tab === "schedule" && fields && <SimpleForm fields={fields} onSubmit={handleSchedule} submitLabel="Schedule session" successText="Session scheduled. See it in Upcoming Sessions." />}

      {tab === "upcoming" && sessions.data && (
        upcoming.length === 0 ? <Card><EmptyState title="No upcoming sessions" text="Schedule one from the Schedule Session tab." /></Card> : (
          <div className="list">
            {upcoming.map((s) => (
              <Card key={s.id}>
                <div className="row">
                  <div className="row-main">
                    <div className="event-date">{formatDate(s.date)}</div>
                    <div><b>{s.menteeName}</b><div className="muted">{s.time} · {s.place}</div>{s.agenda && <div>{s.agenda}</div>}</div>
                  </div>
                  <div className="actions">
                    <Button size="sm" variant="outline" onClick={() => setOpen(open === s.id ? null : s.id)}>Record outcome</Button>
                    <ConfirmButton label="Cancel" confirmLabel="Confirm cancel" onConfirm={() => handleCancel(s.id)} />
                  </div>
                </div>
                {open === s.id && <CompleteForm onSave={async (v) => { await completeSession(s.id, v); setOpen(null); sessions.reload(); }} />}
              </Card>
            ))}
          </div>
        )
      )}

      {tab === "history" && sessions.data && (
        history.length === 0 ? <Card><EmptyState title="No sessions yet" text="Completed sessions appear here." /></Card> : (
          <div className="list">
            {history.map((s) => (
              <Card key={s.id}>
                <div className="row">
                  <div><b>{s.menteeName}</b> <Tag outline>{s.status === "completed" ? "Completed" : "Cancelled"}</Tag><div className="muted">{formatDate(s.date)} · {s.time} · {s.place}</div></div>
                </div>
                {s.outcome && <p>{s.outcome}</p>}
                {s.followUps.map((f) => (
                  <label className="member-line" key={f.id}>
                    <span className="row-main" style={{ alignItems: "center" }}>
                      <input type="checkbox" checked={f.done} onChange={(e) => handleFollowUp(s.id, f.id, e.target.checked)} aria-label={f.text} />
                      <span style={f.done ? { textDecoration: "line-through", color: "var(--mute)" } : undefined}>{f.text}</span>
                    </span>
                  </label>
                ))}
              </Card>
            ))}
          </div>
        )
      )}
    </>
  );
}
