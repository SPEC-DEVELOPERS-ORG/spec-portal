import PageBanner from "../../components/common/PageBanner";
import SectionTabs from "../../components/common/SectionTabs";
import Avatar from "../../components/Avatar";
import Card from "../../components/Card";
import EmptyState from "../../components/common/EmptyState";
import ProgressBar from "../../components/common/ProgressBar";
import Table from "../../components/common/Table";
import Tag from "../../components/common/Tag";
import { divisionName } from "../../config/divisions";
import useFetch from "../../hooks/useFetch";
import { getMentees } from "../../services/mentor";

const TABS = [
  { label: "Assigned Mentees", to: "/mentor/mentees" },
  { label: "Mentee Profiles", to: "/mentor/profiles" },
  { label: "Mentee Progress", to: "/mentor/mentee-progress" },
];
const TITLES = { list: "Assigned Mentees", progress: "Mentee Progress" };
const hasPercent = (value) => typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= 100;

// tab: "list" | "profiles" | "progress"
export default function Mentees({ tab = "list" }) {
  const mentees = useFetch(getMentees);
  const list = mentees.data ?? [];

  return (
    <>
      <PageBanner title={TITLES[tab]} subtitle="Review recorded learning and mentorship information for the students assigned to you." chips={[`${list.length} assigned mentees`]} />
      <SectionTabs tabs={TABS} />
      {mentees.loading && !mentees.data && <p className="muted">Loading assigned mentees…</p>}
      {mentees.error && <p className="error" role="alert">{mentees.error}</p>}
      {mentees.data && list.length === 0 && <Card><EmptyState title="No mentees yet" text="The Division Head will assign mentees to you." /></Card>}

      {mentees.data && list.length > 0 && tab === "list" && (
        <div className="two-col">
          {list.map((mentee) => (
            <Card key={mentee.id}>
              <div className="row-main" style={{ alignItems: "center" }}>
                <Avatar name={mentee.name} />
                <div>
                  <b>{mentee.name}</b>
                  <div className="muted">{divisionName(mentee.division)} · {mentee.level}</div>
                </div>
              </div>
              <div style={{ margin: "8px 0" }}>{(mentee.skills ?? []).map((skill) => <Tag key={skill}>{skill}</Tag>)}</div>
              {mentee.team?.name && <p className="muted">Team: {mentee.team.name}{mentee.teamResponsibility ? ` · ${mentee.teamResponsibility}` : ""}</p>}
              {hasPercent(mentee.progress) ? (
                <><ProgressBar value={mentee.progress} label={`${mentee.name} roadmap progress`} /><small className="muted">{mentee.progress}% of roadmap</small></>
              ) : (
                <p className="muted">Member-level roadmap completion is not recorded.</p>
              )}
            </Card>
          ))}
        </div>
      )}

      {mentees.data && list.length > 0 && tab === "progress" && (
        <>
          <p className="muted">Percentages and support indicators appear only when a recorded value is supplied for that mentee. Missing records are not treated as zero.</p>
          <Card>
            <Table head={["Mentee", "Roadmap progress", "Participation", ""]}>
              {[...list].sort((left, right) => {
                if (hasPercent(left.progress) && hasPercent(right.progress)) return left.progress - right.progress;
                if (hasPercent(left.progress)) return -1;
                if (hasPercent(right.progress)) return 1;
                return left.name.localeCompare(right.name);
              }).map((mentee) => (
                <tr key={mentee.id}>
                  <td><span className="row-main" style={{ alignItems: "center" }}><Avatar name={mentee.name} size={32} />{mentee.name}</span></td>
                  <td style={{ minWidth: 150 }}>{hasPercent(mentee.progress) ? <><ProgressBar value={mentee.progress} label={`${mentee.name} roadmap progress`} /><small className="muted">{mentee.progress}%</small></> : <span className="muted">Not recorded</span>}</td>
                  <td>{hasPercent(mentee.participation) ? `${mentee.participation}%` : <span className="muted">Not recorded</span>}</td>
                  <td>{hasPercent(mentee.progress) && mentee.progress < 50 && <Tag outline>Needs support</Tag>}</td>
                </tr>
              ))}
            </Table>
          </Card>
        </>
      )}
    </>
  );
}
