import { useState } from "react";
import PageBanner from "../../components/common/PageBanner";
import Card from "../../components/Card";
import Button from "../../components/common/Button";
import StatCard from "../../components/common/StatCard";
import BarList from "../../components/common/BarList";
import Table from "../../components/common/Table";
import useFetch from "../../hooks/useFetch";
import { getClubReport } from "../../services/reports";
import { downloadCsv } from "../../utils/csv";
import { formatDate } from "../../utils/format";

const PERIODS = [{ id: "term", name: "This term" }, { id: "all", name: "All time" }];

export default function Reports() {
  const [period, setPeriod] = useState("term");
  const report = useFetch(() => getClubReport({ period }), [period]);
  const d = report.data;

  function exportCsv() {
    downloadCsv(`spec-report-${period}.csv`, [
      ["Section", "Name", "Value"],
      ...Object.entries(d.stats).map(([k, v]) => ["Summary", k, v]),
      ...d.attendanceByDivision.map((r) => ["Attendance by division (%)", r.name, r.value]),
      ...d.membersByMonth.map((r) => ["New members by month", r.name, r.value]),
      ...d.topEvents.map((e) => ["Top events", e.title, e.attendance]),
    ]);
  }

  return (
    <>
      <PageBanner title="Reports" subtitle="Summary numbers for the club." />

      <div className="toolbar">
        <select className="field" aria-label="Period" value={period} onChange={(e) => setPeriod(e.target.value)}>
          {PERIODS.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
        <Button variant="outline" disabled={!d} onClick={exportCsv}>Download CSV</Button>
      </div>

      {report.loading && !d && <p className="muted">Loading…</p>}
      {report.error && <p className="error" role="alert">{report.error}</p>}

      {d && (
        <>
          <div className="stat-grid">
            <StatCard value={d.stats.attendance} label="Average attendance" />
            <StatCard value={d.stats.newMembers} label="New members" />
            <StatCard value={d.stats.hackathons} label="Hackathons" />
            <StatCard value={d.stats.projects} label="Projects shipped" />
          </div>

          <div className="two-col">
            <div>
              <h2 className="section">Attendance by division (%)</h2>
              <Card><BarList rows={d.attendanceByDivision} /></Card>
            </div>
            <div>
              <h2 className="section">New members by month</h2>
              <Card><BarList rows={d.membersByMonth} /></Card>
            </div>
          </div>

          <h2 className="section">Best attended events</h2>
          <Card>
            <Table head={["Event", "Date", "Attendance"]}>
              {d.topEvents.map((e) => (
                <tr key={e.title}><td>{e.title}</td><td>{formatDate(e.date)}</td><td>{e.attendance}</td></tr>
              ))}
            </Table>
          </Card>
        </>
      )}
    </>
  );
}
