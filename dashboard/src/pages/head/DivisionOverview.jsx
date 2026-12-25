import { Link } from "react-router-dom";
import PageBanner from "../../components/common/PageBanner";
import Card from "../../components/Card";
import StatCard from "../../components/common/StatCard";
import BarList from "../../components/common/BarList";
import { useAuth } from "../../context/AuthContext";
import { divisionName } from "../../config/divisions";
import useFetch from "../../hooks/useFetch";
import { getDivisionOverview } from "../../services/division";
import { formatDate } from "../../utils/format";
import "./head.css";

export default function DivisionOverview() {
  const { user } = useAuth();
  const { data, loading, error } = useFetch(() => getDivisionOverview({ division: user.division }), [user.division]);

  return (
    <>
      <PageBanner title={`${divisionName(user.division)} Division`} subtitle="Your division at a glance." chips={["Division Head"]} />
      {loading && <p className="muted">Loading…</p>}
      {error && <p className="error" role="alert">{error}</p>}

      {data && (
        <>
          <div className="stat-grid">
            <StatCard value={data.stats.members} label="Members" to="/head/members" />
            <StatCard value={data.stats.pendingApplications} label="Applications to review" to="/head/applications" />
            <StatCard value={data.stats.activeProjects} label="Active projects" to="/head/projects" />
            <StatCard value={data.stats.attendance} label="Average attendance" to="/head/attendance" />
          </div>

          <h2 className="section">Needs your attention</h2>
          <Card>
            <ul className="attention">
              <li><Link to="/head/applications"><b>{data.attention.applications}</b> applications waiting for your decision</Link></li>
              <li><Link to="/head/teams"><b>{data.attention.teamsToReview}</b> teams waiting for your review</Link></li>
              <li><Link to="/head/teams"><b>{data.attention.waitingForTeam}</b> members without a team</Link></li>
            </ul>
          </Card>

          <div className="two-col">
            <div>
              <h2 className="section">Project progress (%)</h2>
              <Card>{data.projects.length ? <BarList rows={data.projects} /> : <span className="muted">No projects yet.</span>}</Card>
            </div>
            <div>
              <h2 className="section">Next sessions</h2>
              <Card>
                {data.nextSessions.length === 0 && <span className="muted">Nothing scheduled.</span>}
                {data.nextSessions.map((s) => (
                  <div className="event-row" key={`${s.kind}-${s.id}`}>
                    <div className="event-date">{formatDate(s.date)}</div>
                    <div><b>{s.title}</b><div className="muted">{s.kind} · {s.time} · {s.place}</div></div>
                  </div>
                ))}
              </Card>
            </div>
          </div>
        </>
      )}
    </>
  );
}
