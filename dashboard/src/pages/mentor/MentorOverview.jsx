import { Link } from "react-router-dom";
import PageBanner from "../../components/common/PageBanner";
import Card from "../../components/Card";
import StatCard from "../../components/common/StatCard";
import useFetch from "../../hooks/useFetch";
import { getMentorOverview } from "../../services/mentor";
import { formatDate } from "../../utils/format";
import "../head/head.css";

export default function MentorOverview() {
  const { data, loading, error } = useFetch(getMentorOverview);
  const needsSupport = data?.attention?.needSupport ?? [];

  return (
    <>
      <PageBanner title="Mentor Overview" subtitle="Your mentees, projects, sessions and pending reviews." chips={["Mentor"]} />
      {loading && <p className="muted">Loading…</p>}
      {error && <p className="error" role="alert">{error}</p>}

      {data && (
        <>
          <div className="stat-grid">
            <StatCard value={data.stats.mentees} label="Mentees" to="/mentor/mentees" />
            <StatCard value={data.stats.projects} label="Assigned projects" to="/mentor/projects" />
            <StatCard value={data.stats.upcomingSessions} label="Upcoming sessions" to="/mentor/sessions" />
            <StatCard value={data.stats.pendingReviews} label="Pending reviews" to="/mentor/reviews" />
          </div>

          <div className="two-col">
            <div>
              <h2 className="section">Needs your attention</h2>
              <Card>
                <ul className="attention">
                  <li><Link to="/mentor/reviews"><b>{data.attention.reviews}</b> submissions waiting for review</Link></li>
                  <li><Link to="/mentor/sessions/history"><b>{data.attention.followUps}</b> follow-up actions still open</Link></li>
                  <li>
                    {needsSupport.length > 0 ? (
                      <Link to="/mentor/mentee-progress"><b>{needsSupport.length}</b> mentees have recorded roadmap progress below 50%: {needsSupport.join(", ")}</Link>
                    ) : (
                      <Link to="/mentor/mentee-progress">Review recorded mentee progress</Link>
                    )}
                  </li>
                </ul>
              </Card>
            </div>
            <div>
              <h2 className="section">Upcoming sessions</h2>
              <Card>
                {data.nextSessions.length === 0 && <span className="muted">No sessions scheduled.</span>}
                {data.nextSessions.map((s) => (
                  <div className="event-row" key={s.id}>
                    <div className="event-date">{formatDate(s.date)}</div>
                    <div><b>{s.menteeName}</b><div className="muted">{s.time} · {s.place}</div></div>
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
