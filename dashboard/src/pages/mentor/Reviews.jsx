import { useState } from "react";
import PageBanner from "../../components/common/PageBanner";
import SectionTabs from "../../components/common/SectionTabs";
import Avatar from "../../components/Avatar";
import Button from "../../components/common/Button";
import Card from "../../components/Card";
import EmptyState from "../../components/common/EmptyState";
import Field from "../../components/common/Field";
import Tag from "../../components/common/Tag";
import useFetch from "../../hooks/useFetch";
import { getSubmissions, reviewSubmission } from "../../services/mentor";
import { formatDate } from "../../utils/format";

const TABS = [
  { label: "Pending Reviews", to: "/mentor/reviews" },
  { label: "Reviewed Submissions", to: "/mentor/reviews/done" },
];

function ReviewForm({ onSubmit }) {
  const [decision, setDecision] = useState("approved");
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    if (!feedback.trim()) return setError("Write your feedback so the mentee can improve.");
    setBusy(true);
    setError("");
    try {
      await onSubmit({ decision, feedback: feedback.trim() });
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate style={{ marginTop: 12 }}>
      <div className="form-grid two">
        <Field label="Decision">
          <select className="field" value={decision} onChange={(e) => setDecision(e.target.value)}>
            <option value="approved">Approve</option>
            <option value="changes">Ask for changes</option>
          </select>
        </Field>
        <Field label="Feedback" error={error}><textarea className="field" value={feedback} onChange={(e) => setFeedback(e.target.value)} /></Field>
      </div>
      <div className="form-actions"><Button disabled={busy}>{busy ? "Saving…" : "Submit review"}</Button></div>
    </form>
  );
}

// tab: "pending" | "done"
export default function Reviews({ tab = "pending" }) {
  const status = tab === "done" ? "reviewed" : "pending";
  const subs = useFetch(() => getSubmissions(status), [status]);
  const pending = useFetch(() => getSubmissions("pending"));

  async function handle(id, review) {
    await reviewSubmission(id, review);
    subs.reload();
    pending.reload();
  }

  return (
    <>
      <PageBanner title={tab === "done" ? "Reviewed Submissions" : "Pending Reviews"} subtitle="Check assignments, coding tasks and project milestones against the requirements." chips={[`${pending.data?.length ?? 0} waiting`]} />
      <SectionTabs tabs={TABS} />
      {subs.loading && !subs.data && <p className="muted">Loading…</p>}
      {subs.error && <p className="error" role="alert">{subs.error}</p>}
      {subs.data && subs.data.length === 0 && <Card><EmptyState title={tab === "done" ? "Nothing reviewed yet" : "All caught up"} text={tab === "done" ? "Reviewed work appears here." : "New submissions from your mentees appear here."} /></Card>}

      <div className="list">
        {subs.data?.map((s) => (
          <Card key={s.id}>
            <div className="row">
              <div className="row-main" style={{ alignItems: "center" }}>
                <Avatar name={s.menteeName} />
                <div><b>{s.title}</b> <Tag>{s.kind}</Tag><div className="muted">{s.menteeName} · {formatDate(s.date)}</div></div>
              </div>
              <a href={s.link} target="_blank" rel="noopener noreferrer">Open work</a>
            </div>
            <p className="muted">{s.note}</p>
            {tab === "pending" ? (
              <ReviewForm onSubmit={(r) => handle(s.id, r)} />
            ) : (
              <>
                <Tag outline>{s.decision === "approved" ? "Approved" : "Changes requested"}</Tag>
                <p>{s.feedback}</p>
              </>
            )}
          </Card>
        ))}
      </div>
    </>
  );
}
