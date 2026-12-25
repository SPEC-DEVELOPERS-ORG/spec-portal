import { useState } from "react";
import PageBanner from "../../components/common/PageBanner";
import SectionTabs from "../../components/common/SectionTabs";
import Avatar from "../../components/Avatar";
import Card from "../../components/Card";
import EmptyState from "../../components/common/EmptyState";
import Tag from "../../components/common/Tag";
import { divisionName } from "../../config/divisions";
import useFetch from "../../hooks/useFetch";
import { getFeedback, getMentees, getSessions } from "../../services/mentor";
import { formatDate } from "../../utils/format";
import MenteeDevelopment from "./MenteeDevelopment";
import "./mentees.css";
import "./mentee-development.css";

const TABS = [
  { label: "Assigned Mentees", to: "/mentor/mentees" },
  { label: "Mentee Profiles", to: "/mentor/profiles" },
  { label: "Mentee Progress", to: "/mentor/mentee-progress" },
];
const sameId = (left, right) => String(left) === String(right);

export default function MenteeProfiles() {
  const mentees = useFetch(getMentees);
  const sessions = useFetch(getSessions);
  const feedback = useFetch(getFeedback);
  const [selected, setSelected] = useState("");
  const [overrides, setOverrides] = useState({});
  const base = (mentees.data ?? []).find((mentee) => sameId(mentee.id, selected)) ?? mentees.data?.[0];
  const current = base ? { ...base, ...overrides[base.id] } : null;
  const currentSessions = sessions.data?.filter((session) => sameId(session.menteeId, current?.id)).sort((a, b) => String(b.date).localeCompare(String(a.date))) ?? [];
  const currentFeedback = feedback.data?.filter((item) => sameId(item.menteeId, current?.id)).sort((a, b) => String(b.date).localeCompare(String(a.date))) ?? [];
  const error = mentees.error || sessions.error || feedback.error;

  function applyUpdate(patch) {
    if (!current) return;
    setOverrides((value) => ({ ...value, [current.id]: { ...value[current.id], ...patch } }));
  }

  return (
    <>
      <PageBanner title="Mentee Profiles" subtitle="Review goals, learning plans and mentorship history for your assigned mentees." chips={[`${mentees.data?.length ?? 0} assigned mentees`]} />
      <SectionTabs tabs={TABS} />
      {mentees.loading && !mentees.data && <p className="muted">Loading mentee profiles…</p>}
      {error && <p className="error" role="alert">{error}</p>}
      {mentees.data && mentees.data.length === 0 && <Card><EmptyState title="No mentees yet" text="The Division Head will assign mentees to you." /></Card>}
      {current && (
        <>
          <Card>
            <label className="form-field">
              <span>Mentee</span>
              <select className="field" value={current.id} onChange={(event) => setSelected(event.target.value)}>
                {mentees.data.map((mentee) => <option key={mentee.id} value={mentee.id}>{mentee.name}</option>)}
              </select>
            </label>
            <div className="row-main" style={{ alignItems: "center", margin: "14px 0" }}>
              <Avatar name={current.name} size={56} />
              <div><h2>{current.name}</h2><div className="muted">{divisionName(current.division)} · {current.level} · joined {formatDate(current.joined)}</div></div>
            </div>
            <div className="details" style={{ marginTop: 0 }}>
              <dl>
                <dt>Team</dt><dd>{current.team?.name || "No team placement recorded"}</dd>
                {current.teamResponsibility && <><dt>Responsibility</dt><dd>{current.teamResponsibility}</dd></>}
                <dt>Goals</dt><dd>{current.goals || "No goal recorded"}</dd>
                <dt>Skills</dt><dd>{(current.skills ?? []).map((skill) => <Tag key={skill}>{skill}</Tag>)}</dd>
                <dt>Email</dt><dd>{current.email || "Not recorded"}</dd>
                <dt>Contact</dt><dd>{current.contact || "Not recorded"}</dd>
                <dt>Completed sessions</dt><dd>{sessions.data ? currentSessions.filter((session) => session.status === "completed").length : "Loading…"}</dd>
                <dt>Feedback records</dt><dd>{feedback.data ? currentFeedback.length : "Loading…"}</dd>
                <dt>Latest feedback</dt><dd>{feedback.data ? currentFeedback[0]?.feedback ?? "None recorded" : "Loading…"}</dd>
              </dl>
            </div>
          </Card>

          <MenteeDevelopment key={current.id} mentee={current} onUpdate={applyUpdate} />
          <div className="two-col" style={{ marginTop: 16 }}>
            <Card>
              <h2 className="section">Mentor session history</h2>
              {!sessions.data && sessions.loading && <p className="muted">Loading session records…</p>}
              {sessions.data && currentSessions.length === 0 && <EmptyState title="No sessions recorded" text="Session history for this mentee will appear here." />}
              {currentSessions.map((session) => (
                <div className="event-row" key={session.id}>
                  <div className="event-date">{formatDate(session.date)}</div>
                  <div><b>{session.agenda || "Mentor session"}</b><div className="muted">{session.time} · {session.place} · {session.status}</div>{session.outcome && <p>{session.outcome}</p>}
                    {session.followUps?.map((item) => <div className="muted" key={item.id}>{item.done ? "✓" : "○"} {item.text}</div>)}
                  </div>
                </div>
              ))}
            </Card>
            <Card>
              <h2 className="section">Feedback history</h2>
              {!feedback.data && feedback.loading && <p className="muted">Loading feedback records…</p>}
              {feedback.data && currentFeedback.length === 0 && <EmptyState title="No feedback recorded" text="Mentor feedback for this mentee will appear here." />}
              {currentFeedback.map((item) => (
                <div className="mentor-feedback-item" key={item.id}>
                  <b>{item.area || "Mentor feedback"}</b><small className="muted"> · {formatDate(item.date)}</small>
                  {item.title && <p className="muted">{item.title}</p>}
                  <p>{item.feedback}</p>
                  {item.improvements && <p className="muted">Recommended next steps: {item.improvements}</p>}
                </div>
              ))}
            </Card>
          </div>
        </>
      )}
    </>
  );
}
