import PageBanner from "../../components/common/PageBanner";
import Card from "../../components/Card";
import StatCard from "../../components/common/StatCard";
import BarList from "../../components/common/BarList";
import useFetch from "../../hooks/useFetch";
import { getClubOverview } from "../../services/overview";
import { formatDate } from "../../utils/format";

export default function ClubOverview() {
  const { data, loading, error } = useFetch(getClubOverview);

  return (
    <>
      <PageBanner title="Club Overview" subtitle="All divisions at a glance." chips={["3 divisions", "SPEC · Jimma University"]} />

      {loading && <p className="muted">Loading…</p>}
      {error && <p className="error" role="alert">{error}</p>}

      {data && (
        <>
          <div className="stat-grid">
            <StatCard value={data.stats.members} label="Members" to="/executive/members" />
            <StatCard value={data.stats.pendingRequests} label="Pending requests" to="/executive/members" />
            <StatCard value={data.stats.events} label="Events" to="/executive/events" />
            <StatCard value={data.stats.projects} label="Projects" to="/executive/projects" />
          </div>

          <h2 className="section">Members per division</h2>
          <Card><BarList rows={data.membersByDivision} /></Card>

          <div className="two-col">
            <div>
              <h2 className="section">Projects</h2>
              <Card><BarList rows={data.projectsByStatus} /></Card>
            </div>
            <div>
              <h2 className="section">Next events</h2>
              <Card>
                {data.nextEvents.map((e) => (
                  <div className="event-row" key={e.id}>
                    <div className="event-date">{formatDate(e.date)}</div>
                    <div>
                      <b>{e.title}</b>
                      <div className="muted">{e.place} · {e.audience}</div>
                    </div>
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
