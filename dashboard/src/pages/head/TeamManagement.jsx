import { useState } from "react";
import PageBanner from "../../components/common/PageBanner";
import Avatar from "../../components/Avatar";
import Button from "../../components/common/Button";
import Card from "../../components/Card";
import ConfirmButton from "../../components/common/ConfirmButton";
import EmptyState from "../../components/common/EmptyState";
import Tag from "../../components/common/Tag";
import TeamPlacement from "../../features/teams/TeamPlacement";
import { useAuth } from "../../context/AuthContext";
import { MATCHERS, divisionName } from "../../config/divisions";
import useFetch from "../../hooks/useFetch";
import { decideTeam, getTeams } from "../../services/division";
import { getHackathons, getSoloMembers, saveTeams } from "../../services/teams";
import "../../features/teams/teams.css";

const formatHistoryAction = (action) => ({
  approved: "Group application approved",
  declined: "Group application declined",
  "placement-confirmed": "Team placement confirmed",
  "member-moved": "Member moved",
  "responsibility-changed": "Responsibility changed",
}[action] ?? String(action ?? "Team action").replaceAll("-", " "));
const valuesOf = (value) => Array.isArray(value) ? value : typeof value === "string" ? value.split(/[,;]+/).map((item) => item.trim()).filter(Boolean) : [];
const isGroupTeam = (team) => /^(group|team)( application)?$/.test(String(team.source ?? team.origin ?? team.registrationType ?? team.type ?? "").toLowerCase().replace(/[_-]+/g, " ").trim());

function TeamCard({ team, onApprove, onDecline }) {
  const members = team.members ?? [];
  const history = team.history ?? [];
  const groupApplication = isGroupTeam(team);
  const leader = team.teamLeader ?? team.leader ?? team.leaderName ?? team.contactPerson;

  return (
    <Card className="team-details-card">
      <div className="team-card-heading">
        <div>
          <div className="row-main">
            <h3>{team.name || "Unnamed team"}</h3>
            <Tag outline>{groupApplication ? "Group application" : "Individual placements"}</Tag>
            {team.status && <Tag>{team.status === "approved" ? "Confirmed" : team.status}</Tag>}
          </div>
          {team.division && <small className="muted">{divisionName(team.division)}</small>}
        </div>
        {leader && <span className="muted">Leader: {typeof leader === "object" ? leader.name : leader}</span>}
      </div>

      {team.createdAt && <small className="muted">Created: {String(team.createdAt).slice(0, 10)}</small>}
      {(team.description || team.teamDescription) && <p className="team-match-explanation">{team.description || team.teamDescription}</p>}
      {team.eventTitle && <p className="muted">Related activity: {team.eventTitle}</p>}
      <div className="team-detail-members">
        {members.length ? members.map((member) => (
          <div className="member-line" key={member.id}>
            <div className="row-main team-member-identity"><Avatar name={member.name} size={34} /><span><b>{member.name || "Member"}</b><small className="muted">{member.experienceLevel ?? member.level ?? "Experience not recorded"}{member.responsibility ? ` · ${member.responsibility}` : ""}</small></span></div>
            <div className="team-member-tags">{valuesOf(member.skills).map((skill) => <Tag key={skill}>{skill}</Tag>)}</div>
            {(valuesOf(member.interests ?? member.technicalInterests).length > 0 || valuesOf(member.preferredResponsibilities ?? member.preferredRoles).length > 0) && <div className="team-profile-notes">
              {valuesOf(member.interests ?? member.technicalInterests).length > 0 && <span><b>Interests:</b> {valuesOf(member.interests ?? member.technicalInterests).join(", ")}</span>}
              {valuesOf(member.preferredResponsibilities ?? member.preferredRoles).length > 0 && <span><b>Prefers:</b> {valuesOf(member.preferredResponsibilities ?? member.preferredRoles).join(", ")}</span>}
            </div>}
          </div>
        )) : <p className="muted">No member details were returned for this team.</p>}
      </div>

      {history.length > 0 && <details className="team-history">
        <summary>Placement and decision history</summary>
        <ul>{history.map((item, index) => <li key={`${item.action}-${item.date}-${index}`}>{formatHistoryAction(item.action)}{item.date ? ` · ${item.date}` : ""}{item.reason ? ` · ${item.reason}` : ""}{item.actorName ? ` · by ${item.actorName}` : ""}</li>)}</ul>
      </details>}

      {(onApprove || onDecline) && <div className="actions" style={{ marginTop: 12 }}>
        {onApprove && <Button size="sm" onClick={onApprove}>Approve whole group</Button>}
        {onDecline && <ConfirmButton label="Decline whole group" confirmLabel="Confirm group decline" onConfirm={onDecline} />}
      </div>}
    </Card>
  );
}

export default function TeamManagement() {
  const { user } = useAuth();
  const division = user?.division;
  const matcher = MATCHERS[division];
  const [tab, setTab] = useState("overview");
  const [error, setError] = useState("");
  const teams = useFetch(() => division ? getTeams({ division }) : Promise.resolve([]), [division]);
  const solo = useFetch(() => division ? getSoloMembers({ division }) : Promise.resolve([]), [division]);
  const hackathons = useFetch(() => division ? getHackathons({ division }) : Promise.resolve([]), [division]);

  async function decide(id, decision) {
    setError("");
    try {
      await decideTeam(id, decision, division);
      teams.reload();
      solo.reload();
    } catch (e) {
      setError(e.message);
    }
  }

  async function handleSave(payload) {
    await saveTeams({ ...payload, division });
    solo.reload();
    teams.reload();
  }

  const rows = teams.data ?? [];
  const pending = rows.filter((team) => team.status === "pending" && isGroupTeam(team));
  const approved = rows.filter((team) => team.status === "approved");
  const declined = rows.filter((team) => team.status === "declined");
  const approvedGroupCount = approved.filter(isGroupTeam).length;
  const placedMembers = approved.reduce((total, team) => total + (team.members?.length ?? 0), 0);
  const waitingCount = solo.data?.length ?? 0;

  return (
    <>
      <PageBanner
        title="Team Management"
        subtitle={division ? `Review group applications and place approved individual members in ${divisionName(division)}.` : "Manage teams in your assigned division."}
        chips={[`${pending.length} group applications to review`, `${waitingCount} individual members waiting`, `${approved.length} confirmed teams`]}
      />

      {!division && <p className="error" role="alert">Your account has no assigned division. Team records cannot be shown or changed.</p>}
      {error && <p className="error" role="alert">{error}</p>}
      {(teams.error || solo.error || hackathons.error) && <p className="error" role="alert">{teams.error || solo.error || hackathons.error}</p>}

      <div className="team-management-tabs" role="tablist" aria-label="Team management sections">
        {[{ id: "overview", label: "Overview" }, { id: "unassigned", label: "Unassigned members" }, { id: "review", label: "Group applications" }, { id: "teams", label: "Existing teams" }].map((item) => (
          <button key={item.id} type="button" role="tab" aria-selected={tab === item.id} className={`section-tab${tab === item.id ? " on" : ""}`} onClick={() => setTab(item.id)}>{item.label}{item.id === "review" && pending.length > 0 ? ` (${pending.length})` : ""}</button>
        ))}
      </div>

      {teams.loading && !teams.data && <p className="muted">Loading team records…</p>}
      {solo.loading && !solo.data && <p className="muted">Loading unassigned members…</p>}

      {division && tab === "overview" && teams.data && solo.data && <>
        <div className="team-overview-grid">
          <Card><span className="muted">Group applications to review</span><strong>{pending.length}</strong></Card>
          <Card><span className="muted">Approved group teams</span><strong>{approvedGroupCount}</strong></Card>
          <Card><span className="muted">Individual members waiting</span><strong>{waitingCount}</strong></Card>
          <Card><span className="muted">Members in confirmed teams</span><strong>{placedMembers}</strong></Card>
        </div>
        <div className="team-overview-columns">
          <Card>
            <div className="team-overview-heading"><div><h2>Needs your review</h2><p className="muted">Each group application receives one decision for the proposed team.</p></div><Button size="sm" variant="outline" onClick={() => setTab("review")}>Review groups</Button></div>
            {pending.length ? pending.slice(0, 3).map((team) => <div className="team-overview-row" key={team.id}><div><b>{team.name}</b><small className="muted">{team.members?.length ?? 0} proposed members</small></div><Tag outline>Group application</Tag></div>) : <p className="muted">No group applications are waiting.</p>}
          </Card>
          <Card>
            <div className="team-overview-heading"><div><h2>Individual placement queue</h2><p className="muted">Only approved individual applicants appear here.</p></div><Button size="sm" variant="outline" onClick={() => setTab("unassigned")}>Open queue</Button></div>
            {waitingCount ? solo.data.slice(0, 4).map((member) => <div className="team-overview-row" key={member.id}><div><b>{member.name}</b><small className="muted">{(member.skills ?? []).join(", ") || "No skills recorded"}</small></div><Tag outline>{member.experienceLevel ?? member.level ?? "Experience not recorded"}</Tag></div>) : <p className="muted">No approved individual members are waiting for placement.</p>}
          </Card>
        </div>
      </>}

      {division && tab === "unassigned" && solo.data && hackathons.data && <>
        <h2 className="section">{matcher?.title ?? "Team matcher"}</h2>
        <p className="muted">Suggestions use the information applicants provided. You review, adjust, and confirm placements; group-application members stay with their original group.</p>
        <TeamPlacement members={solo.data} hackathons={hackathons.data} onSave={handleSave} mode={matcher?.mode ?? "learning"} noun={matcher?.noun ?? "team"} />
      </>}

      {division && tab === "review" && teams.data && <>
        <h2 className="section">Group applications awaiting a whole-team decision</h2>
        {pending.length ? <div className="team-grid">{pending.map((team) => <TeamCard key={team.id} team={team} onApprove={() => decide(team.id, "approved")} onDecline={() => decide(team.id, "declined")} />)}</div> : <Card><EmptyState title="No group applications to review" text="Group applications appear here as one proposed team. Individual applicants are handled in Applications." /></Card>}
      </>}

      {division && tab === "teams" && teams.data && <>
        <h2 className="section">Confirmed teams</h2>
        {approved.length ? <div className="team-grid">{approved.map((team) => <TeamCard key={`${team.source}-${team.id}`} team={team} />)}</div> : <Card><EmptyState title="No confirmed teams yet" text="Approved group applications and confirmed individual placements will appear here." /></Card>}
        {declined.length > 0 && <details className="declined-team-history"><summary>Declined group applications ({declined.length})</summary><div className="team-grid">{declined.map((team) => <TeamCard key={team.id} team={team} />)}</div></details>}
      </>}
    </>
  );
}
