import PageBanner from "../../components/common/PageBanner";
import Card from "../../components/Card";
import SimpleForm from "../../components/common/SimpleForm";
import StatCard from "../../components/common/StatCard";
import Table from "../../components/common/Table";
import Tag from "../../components/common/Tag";
import { useAuth } from "../../context/AuthContext";
import useFetch from "../../hooks/useFetch";
import { getDivisionOverview, getDivisionReports, submitDivisionReport } from "../../services/division";
import { formatDate } from "../../utils/format";

const PERIODS = ["Term 1, 2027", "Term 2, 2026"].map((p) => ({ id: p, name: p }));
const FIELDS = [
  { name: "period", label: "Period", type: "select", options: PERIODS },
  { name: "highlights", label: "Highlights and achievements", type: "textarea", required: true },
  { name: "challenges", label: "Challenges", type: "textarea" },
  { name: "plans", label: "Plans for next period", type: "textarea" },
];

export default function Reports() {
  const { user } = useAuth();
  const overview = useFetch(() => getDivisionOverview({ division: user.division }), [user.division]);
  const reports = useFetch(getDivisionReports);

  async function handleSubmit(data) {
    await submitDivisionReport(data);
    reports.reload();
  }

  const s = overview.data?.stats;

  return (
    <>
      <PageBanner title="Progress Reports" subtitle="Prepare and submit your division report to the Executive Committee." />

      {s && (
        <div className="stat-grid">
          <StatCard value={s.members} label="Members" />
          <StatCard value={s.attendance} label="Average attendance" />
          <StatCard value={s.activeProjects} label="Active projects" />
          <StatCard value={s.pendingApplications} label="Pending applications" />
        </div>
      )}

      <h2 className="section">New report</h2>
      <SimpleForm fields={FIELDS} onSubmit={handleSubmit} submitLabel="Submit to Executive Committee" successText="Report submitted to the Executive Committee." />

      <h2 className="section">Submitted reports</h2>
      {reports.loading && !reports.data && <p className="muted">Loading…</p>}
      {reports.data && (
        <Card>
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
