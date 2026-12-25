import PageBanner from "../../components/common/PageBanner";
import Card from "../../components/Card";
import EmptyState from "../../components/common/EmptyState";
import SimpleForm from "../../components/common/SimpleForm";
import StatCard from "../../components/common/StatCard";
import Table from "../../components/common/Table";
import Tag from "../../components/common/Tag";
import useFetch from "../../hooks/useFetch";
import { getMentorOverview, getMentorReports, getSessions, submitMentorReport } from "../../services/mentor";
import { formatDate } from "../../utils/format";

const PERIODS = ["Term 1, 2027", "Term 2, 2026"].map((p) => ({ id: p, name: p }));
const FIELDS = [
  { name: "period", label: "Period", type: "select", options: PERIODS },
  { name: "menteeSummary", label: "Mentee progress", type: "textarea", required: true, placeholder: "How are your mentees doing?" },
  { name: "challenges", label: "Challenges", type: "textarea" },
  { name: "support", label: "Support needed from the Division Head", type: "textarea" },
];

export default function MentorReports() {
  const overview = useFetch(getMentorOverview);
  const sessions = useFetch(getSessions);
  const reports = useFetch(getMentorReports);

  async function handleSubmit(data) {
    await submitMentorReport({ ...data, sessionsHeld: sessions.data?.filter((s) => s.status === "completed").length ?? 0 });
    reports.reload();
  }

  const s = overview.data?.stats;
  const held = sessions.data?.filter((x) => x.status === "completed").length;

  return (
    <>
      <PageBanner title="Mentorship Reports" subtitle="Report mentee progress, sessions and challenges to your Division Head." />
      {s && (
        <div className="stat-grid">
          <StatCard value={s.mentees} label="Mentees" />
          <StatCard value={held ?? "…"} label="Sessions held" />
          <StatCard value={s.projects} label="Projects supervised" />
          <StatCard value={s.pendingReviews} label="Pending reviews" />
        </div>
      )}

      <h2 className="section">New report</h2>
      <SimpleForm fields={FIELDS} onSubmit={handleSubmit} submitLabel="Submit to Division Head" successText="Report submitted to your Division Head." />

      <h2 className="section">Submitted reports</h2>
      {reports.loading && !reports.data && <p className="muted">Loading submitted reports…</p>}
      {reports.error && <p className="error" role="alert">{reports.error}</p>}
      {reports.data && (
        <Card>
          {reports.data.length === 0 && <EmptyState title="No reports submitted" text="Reports sent to the Division Head will appear here." />}
          <Table head={["Period", "Submitted", "Status"]}>
            {reports.data.map((r) => (
              <tr key={r.id}><td>{r.period}</td><td>{formatDate(r.date)}</td><td><Tag>{r.status}</Tag></td></tr>
            ))}
          </Table>
        </Card>
      )}
    </>
  );
}
