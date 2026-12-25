import { useMemo, useState } from "react";
import PageBanner from "../../components/common/PageBanner";
import SectionTabs from "../../components/common/SectionTabs";
import Avatar from "../../components/Avatar";
import Card from "../../components/Card";
import EmptyState from "../../components/common/EmptyState";
import StatCard from "../../components/common/StatCard";
import Table from "../../components/common/Table";
import Tag from "../../components/common/Tag";
import { DIVISIONS, divisionName } from "../../config/divisions";
import { useAuth } from "../../context/AuthContext";
import useFetch from "../../hooks/useFetch";
import { getMembers } from "../../services/members";
import { getMemberProgress } from "../../services/division";
import "./member-progress.css";

const TABS = [
  { label: "View Members", to: "/head/members" },
  { label: "Applications", to: "/head/applications" },
  { label: "Responsibilities", to: "/head/responsibilities" },
  { label: "Member Progress", to: "/head/member-progress" },
];

const learningFocus = {
  dev: "Technical learning and practical development",
  cp: "Problem solving and contest practice",
  cb: "Communication, leadership and peer learning",
};

const recordsFor = (progress) => progress?.attendance?.records ?? progress?.attendanceRecords ?? [];
const projectsFor = (progress) => Array.isArray(progress?.projects) ? progress.projects : [];
const stagesFor = (roadmap) => Array.isArray(roadmap?.completedStages) ? roadmap.completedStages : [];
const countFor = (progress, key, legacyKey) => {
  const value = progress?.[key];
  if (Array.isArray(value)) return value.length;
  return Number.isFinite(Number(value)) ? Number(value) : Number(progress?.[legacyKey]) || 0;
};
const hasEvidence = (progress) => {
  if (!progress) return false;
  const roadmap = progress.roadmap ?? {};
  const mentorship = progress.mentorship ?? {};
  return recordsFor(progress).length > 0 || countFor(progress, "projects", "projectCount") > 0 ||
    countFor(progress, "sessionsAttended", "sessionsAttended") > 0 || Boolean(progress.team || progress.responsibility) ||
    roadmap.completionRecorded === true || stagesFor(roadmap).length > 0 ||
    (mentorship.sessions?.length ?? 0) > 0 || (mentorship.feedback?.length ?? 0) > 0;
};

function MemberDetail({ member, progress, division }) {
  const attendance = recordsFor(progress);
  const projects = projectsFor(progress);
  const projectCount = countFor(progress, "projects", "projectCount");
  const legacyAttendanceCount = Number(progress?.sessionsAttended) || 0;
  const roadmap = progress?.roadmap;
  const mentorship = progress?.mentorship;
  const team = progress?.team;

  return (
    <Card className="member-progress-detail">
      <div className="member-progress-person">
        <Avatar name={member.name} size={48} />
        <div>
          <h2>{member.name}</h2>
          <p className="muted">{divisionName(division)}{member.level ? ` · ${member.level}` : ""}</p>
        </div>
      </div>

      <section className="member-progress-section">
        <h3>{learningFocus[division] ?? "Learning"}</h3>
        {stagesFor(roadmap).length > 0 ? (
          <ul className="member-progress-records">
            {stagesFor(roadmap).map((stage) => <li key={stage.id ?? stage.title}>{stage.title ?? stage.name}</li>)}
          </ul>
        ) : roadmap?.completionRecorded ? (
          <p className="muted">Completion records exist, but the completed stage details are not included.</p>
        ) : (
          <p className="muted">No member-level roadmap completion or assessment records are available. The current roadmap describes division stages only.</p>
        )}
      </section>

      <section className="member-progress-section">
        <h3>Attendance</h3>
        {attendance.length > 0 ? (
          <ul className="member-progress-records">
            {attendance.map((record, index) => (
              <li key={record.sessionKey ?? `${record.date}-${index}`}>
                <span><b>{record.sessionName ?? record.title ?? "Session"}</b><small>{record.kind ? `${record.kind} · ` : ""}{record.date || "Date not recorded"}</small></span>
                <Tag outline>{String(record.status ?? (record.present ? "present" : "absent"))}</Tag>
              </li>
            ))}
          </ul>
        ) : legacyAttendanceCount > 0 ? (
          <p>{legacyAttendanceCount} attendance record{legacyAttendanceCount === 1 ? "" : "s"} reported; session details are unavailable.</p>
        ) : (
          <p className="muted">No attendance marks have been recorded. Unmarked sessions are not counted as absences.</p>
        )}
      </section>

      <section className="member-progress-section">
        <h3>Projects</h3>
        {projects.length > 0 ? (
          <ul className="member-progress-records">
            {projects.map((project) => <li key={project.id ?? project.name}><span><b>{project.name}</b><small>Project assignment · individual tasks and contributions are not recorded here</small></span>{project.status && <Tag>{project.status}</Tag>}</li>)}
          </ul>
        ) : projectCount > 0 ? (
          <p>{projectCount} project assignment{projectCount === 1 ? "" : "s"} recorded; project names are unavailable.</p>
        ) : (
          <p className="muted">No project assignment is recorded for this member.</p>
        )}
      </section>

      <section className="member-progress-section">
        <h3>Team</h3>
        {team?.name ? <p><b>{team.name}</b>{team.responsibility ? ` · ${team.responsibility}` : ""}</p> : progress?.responsibility ? <p>Responsibility: {progress.responsibility}</p> : <p className="muted">No confirmed team placement is recorded.</p>}
      </section>

      <section className="member-progress-section">
        <h3>Mentorship</h3>
        {mentorship ? (
          <p>{mentorship.sessions?.length ?? 0} session records · {mentorship.feedback?.length ?? 0} feedback records</p>
        ) : (
          <p className="muted">Mentorship history is not returned by the current Division Head progress endpoint.</p>
        )}
      </section>
    </Card>
  );
}

export default function MemberProgress() {
  const { user } = useAuth();
  const division = DIVISIONS.find((item) => item.id === user?.division)?.id;
  const members = useFetch(() => getMembers({ division }), [division]);
  const progress = useFetch(() => getMemberProgress({ division }), [division]);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [selectedId, setSelectedId] = useState("");

  const rows = useMemo(() => {
    if (!members.data || !Array.isArray(progress.data)) return null;
    const progressByMember = new Map(progress.data.map((record) => [String(record.memberId), record]));
    return members.data.map((member) => ({ member, progress: progressByMember.get(String(member.id)) }));
  }, [members.data, progress.data]);

  const visibleRows = rows?.filter(({ member, progress: record }) => {
    const matchesQuery = `${member.name} ${member.email ?? ""}`.toLowerCase().includes(query.trim().toLowerCase());
    const recorded = hasEvidence(record);
    return matchesQuery && (filter === "all" || (filter === "recorded" ? recorded : !recorded));
  }) ?? null;
  const selected = visibleRows?.find(({ member }) => String(member.id) === String(selectedId)) ?? visibleRows?.[0];
  const attendanceCount = rows?.reduce((sum, row) => sum + (recordsFor(row.progress).length || Number(row.progress?.sessionsAttended) || 0), 0) ?? 0;
  const assignmentCount = rows?.reduce((sum, row) => sum + countFor(row.progress, "projects", "projectCount"), 0) ?? 0;
  const teamCount = rows?.filter(({ progress: record }) => Boolean(record?.team || record?.responsibility)).length ?? 0;
  const error = members.error || progress.error;
  const loading = members.loading || progress.loading;

  return (
    <>
      <PageBanner title="Member Progress" subtitle="Review recorded learning, participation, project assignments, and team placement for your division." chips={[division ? divisionName(division) : "Division unavailable", ...(rows ? [`${rows.length} members`] : [])]} />
      <SectionTabs tabs={TABS} />
      {error && <p className="error" role="alert">{error}</p>}
      {loading && !rows && !error && <p className="muted">Loading member records…</p>}
      {!loading && !error && rows?.length === 0 && <Card><EmptyState title="No members found" text="There are no current member records for this division." /></Card>}

      {rows && rows.length > 0 && (
        <>
          <div className="stat-grid member-progress-stats">
            <StatCard value={rows.length} label="Members in division" />
            <StatCard value={attendanceCount} label="Attendance records" />
            <StatCard value={assignmentCount} label="Project assignments" />
            <StatCard value={teamCount} label="Confirmed team placements" />
          </div>

          <div className="member-progress-layout">
            <Card className="member-progress-list-card">
              <div className="member-progress-toolbar">
                <label className="member-progress-search">
                  <span>Find a member</span>
                  <input className="field" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name or email" />
                </label>
                <label className="member-progress-filter">
                  <span>Records</span>
                  <select className="field" value={filter} onChange={(event) => setFilter(event.target.value)}>
                    <option value="all">All members</option>
                    <option value="recorded">Has recorded activity</option>
                    <option value="missing">No activity recorded</option>
                  </select>
                </label>
              </div>
              {visibleRows?.length ? (
                <Table head={["Member", "Attendance", "Projects", "Team", ""]}>
                  {visibleRows.map(({ member, progress: record }) => (
                    <tr key={member.id} className={String(member.id) === String(selected?.member.id) ? "member-progress-selected" : ""}>
                      <td><button type="button" className="member-progress-select" onClick={() => setSelectedId(String(member.id))} aria-current={String(member.id) === String(selected?.member.id) ? "true" : undefined}><Avatar name={member.name} size={32} /><span>{member.name}</span></button></td>
                      <td>{recordsFor(record).length || Number(record?.sessionsAttended) || 0}</td>
                      <td>{countFor(record, "projects", "projectCount")}</td>
                      <td>{record?.team?.name ?? (record?.responsibility ? "Placement recorded" : "—")}</td>
                      <td><Tag outline>{hasEvidence(record) ? "Records available" : "No records"}</Tag></td>
                    </tr>
                  ))}
                </Table>
              ) : (
                <EmptyState title="No matches" text="Try another name or change the record filter." />
              )}
            </Card>
            {selected && <MemberDetail member={selected.member} progress={selected.progress} division={division} />}
          </div>
        </>
      )}
    </>
  );
}
