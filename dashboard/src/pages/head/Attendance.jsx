import { useEffect, useState } from "react";
import PageBanner from "../../components/common/PageBanner";
import Avatar from "../../components/Avatar";
import Button from "../../components/common/Button";
import Card from "../../components/Card";
import EmptyState from "../../components/common/EmptyState";
import { useAuth } from "../../context/AuthContext";
import useFetch from "../../hooks/useFetch";
import { getMembers } from "../../services/members";
import { getActivities, getAttendance, getTraining, saveAttendance } from "../../services/division";
import { formatDate } from "../../utils/format";

export default function Attendance() {
  const { user } = useAuth();
  const members = useFetch(() => getMembers({ division: user.division }), [user.division]);
  const activities = useFetch(getActivities);
  const training = useFetch(getTraining);
  const [key, setKey] = useState("");
  const [marks, setMarks] = useState({});
  const [marksKey, setMarksKey] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const sessions = activities.data && training.data
    ? [
        ...activities.data.map((a) => ({ key: `activity-${a.id}`, label: `${a.title} · ${formatDate(a.date)}`, date: a.date })),
        ...training.data.map((t) => ({ key: `training-${t.id}`, label: `${t.title} (training) · ${formatDate(t.date)}`, date: t.date })),
      ].sort((a, b) => (a.date < b.date ? 1 : -1))
    : null;

  const selectedKey = sessions?.some((session) => session.key === key)
    ? key
    : sessions?.[0]?.key ?? "";
  const currentMarks = marksKey === selectedKey ? marks : {};
  const present = Object.values(currentMarks).filter(Boolean).length;
  const [loadError, setLoadError] = useState("");
  const pageError = members.error || activities.error || training.error;

  useEffect(() => {
    if (!selectedKey) return;
    let alive = true;
    getAttendance(selectedKey)
      .then((attendance) => {
        if (!alive) return;
        setMarks(attendance);
        setMarksKey(selectedKey);
        setLoadError("");
      })
      .catch((error) => {
        if (alive) setLoadError(error.message || "Could not load attendance.");
      });
    return () => { alive = false; };
  }, [selectedKey]);

  async function save() {
    setBusy(true);
    try {
      await saveAttendance(selectedKey, currentMarks);
      setMessage(`Attendance saved. ${present} present.`);
    } catch (e) {
      setMessage(e.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageBanner title="Attendance" subtitle="Record who came to each activity or training session." chips={selectedKey ? [`${present} present`] : []} />
      {pageError && <p className="error" role="alert">{pageError}</p>}
      {!pageError && (!sessions || !members.data) && <p className="muted">Loading…</p>}
      {loadError && <p className="error" role="alert">{loadError}</p>}
      {!pageError && sessions && members.data && (sessions.length === 0 ? (
        <Card><EmptyState title="No sessions yet" text="Create an activity or a training session first." /></Card>
      ) : (
        <Card>
          <label className="form-field">
            <span>Session</span>
            <select className="field" value={selectedKey} onChange={(e) => { setKey(e.target.value); setMessage(""); }}>
              {sessions.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
            </select>
          </label>
          {members.data.map((m) => (
            <div className="member-line" key={m.id}>
              <span className="row-main" style={{ alignItems: "center" }}><Avatar name={m.name} size={32} />{m.name}</span>
              <button type="button" className="chip" aria-pressed={!!currentMarks[m.id]} onClick={() => setMarks((x) => ({ ...x, [m.id]: !currentMarks[m.id] }))}>
                {currentMarks[m.id] ? "Present" : "Absent"}
              </button>
            </div>
          ))}
          <div className="form-actions">
            <Button disabled={busy} onClick={save}>{busy ? "Saving…" : "Save attendance"}</Button>
            {message && <span role="status" className="muted" style={{ alignSelf: "center" }}>{message}</span>}
          </div>
        </Card>
      ))}
    </>
  );
}
