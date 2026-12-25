import PageBanner from "../../components/common/PageBanner";
import Card from "../../components/Card";
import EmptyState from "../../components/common/EmptyState";
import SimpleForm from "../../components/common/SimpleForm";
import Tag from "../../components/common/Tag";
import useFetch from "../../hooks/useFetch";
import { getFeedback, getMentees, giveFeedback } from "../../services/mentor";
import { formatDate } from "../../utils/format";

const AREAS = ["Technical", "Code quality", "Design", "Teamwork", "Communication"].map((a) => ({ id: a, name: a }));

export default function GiveFeedback() {
  const mentees = useFetch(getMentees);
  const sent = useFetch(getFeedback);
  const history = [...(sent.data ?? [])].sort((a, b) => String(b.date).localeCompare(String(a.date)));

  async function handleSend(data) {
    await giveFeedback(data);
    sent.reload();
  }

 const fields = mentees.data?.length > 0 ? [
    { name: "menteeId", label: "Mentee", type: "select", options: mentees.data.map((m) => ({ id: m.id, name: m.name })) },
    { name: "area", label: "Area", type: "select", options: AREAS },
    { name: "feedback", label: "Feedback", type: "textarea", required: true, placeholder: "What went well and what to work on" },
    { name: "improvements", label: "Recommended improvements", type: "textarea" },
 ] : null;

  return (
    <>
      <PageBanner title="Give Feedback" subtitle="Write clear, constructive feedback for a mentee." chips={[`${history.length} sent`]} />
      {mentees.loading && !mentees.data && <p className="muted">Loading assigned mentees…</p>}
      {mentees.error && <p className="error" role="alert">{mentees.error}</p>}
      {mentees.data?.length === 0 && <Card><EmptyState title="No mentees yet" text="The Division Head will assign mentees to you before you can send feedback." /></Card>}
      {sent.loading && !sent.data && <p className="muted">Loading feedback history…</p>}
      {sent.error && <p className="error" role="alert">{sent.error}</p>}
      {fields && <SimpleForm fields={fields} onSubmit={handleSend} submitLabel="Send feedback" successText="Feedback sent to the mentee." />}

      <h2 className="section">Feedback you sent</h2>
      {sent.data && history.length === 0 && <Card><EmptyState title="No feedback yet" text="Direct feedback, review comments and project feedback will appear here." /></Card>}
      {history.map((f) => (
        <Card key={f.id} style={{ marginBottom: 12 }}>
          <b>{f.menteeName}</b> <Tag>{f.area}</Tag> <small className="muted">{formatDate(f.date)}</small>
          <p>{f.feedback}</p>
          {f.improvements && <p className="muted">Improve: {f.improvements}</p>}
        </Card>
      ))}
    </>
  );
}
