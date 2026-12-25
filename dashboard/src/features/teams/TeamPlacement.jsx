import { useState } from "react";
import Avatar from "../../components/Avatar";
import Button from "../../components/common/Button";
import Card from "../../components/Card";
import EmptyState from "../../components/common/EmptyState";
import Tag from "../../components/common/Tag";
import { describeMatch, missingSkills, skillsOf, suggestTeams } from "../../utils/matcher";
import { formatDate } from "../../utils/format";
import "./teams.css";

const memberRoles = (member) => {
  const value = member.preferredResponsibilities ?? member.preferredRoles ?? member.roles ?? [];
  return Array.isArray(value) ? value : typeof value === "string" ? value.split(/[,;]+/).map((item) => item.trim()).filter(Boolean) : [];
};

function refreshTeam(team) {
  return { ...team, skills: skillsOf(team.members) };
}

// onSave({ eventId, teams: [{ name, memberIds }] }) must return a promise.
export default function TeamPlacement({ members, hackathons, onSave, mode = "development", noun = "team" }) {
  const [eventId, setEventId] = useState(hackathons[0]?.id ?? "");
  const [teamCount, setTeamCount] = useState(1);
  const [requiredSkills, setRequiredSkills] = useState([]);
  const [requiredResponsibilities, setRequiredResponsibilities] = useState([]);
  const [teams, setTeams] = useState(null);
  const [edited, setEdited] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState("");

  const event = hackathons.find((item) => String(item.id) === String(eventId));
  const skillOptions = skillsOf(members);
  const roleOptions = [...new Set(members.flatMap(memberRoles))];
  const available = teams ? members.filter((member) => !teams.some((team) => team.members.some((candidate) => String(candidate.id) === String(member.id)))) : [];
  const hasEmptyTeam = teams?.some((team) => team.members.length === 0);
  const incompleteSkills = teams ? teams.filter((team) => missingSkills(team, requiredSkills).length > 0).length : 0;

  function toggleOption(setter, selected, value) {
    if (edited && !window.confirm("Changing matcher criteria will discard your manual team changes. Continue?")) return;
    setter(selected.includes(value) ? selected.filter((item) => item !== value) : [...selected, value]);
    setTeams(null);
    setEdited(false);
    setSaved("");
  }

  function suggest() {
    if (edited && !window.confirm("Regenerate suggestions and discard your manual changes?")) return;
    setSaved("");
    setError("");
    setTeams(suggestTeams(members, teamCount, requiredSkills, mode, requiredResponsibilities));
    setEdited(false);
  }

  function updateTeams(change) {
    setTeams((current) => change(current).map(refreshTeam));
    setEdited(true);
    setError("");
    setSaved("");
  }

  function move(member, from, to) {
    if (from === to) return;
    updateTeams((current) => current.map((team, index) => {
      if (index === from) return { ...team, members: team.members.filter((item) => String(item.id) !== String(member.id)) };
      if (index === to) return { ...team, members: [...team.members, member] };
      return team;
    }));
  }

  function addMember(memberId, teamIndex) {
    const member = available.find((item) => String(item.id) === String(memberId));
    if (!member) return;
    updateTeams((current) => current.map((team, index) => index === teamIndex ? { ...team, members: [...team.members, member] } : team));
  }

  function removeMember(memberId, teamIndex) {
    updateTeams((current) => current.map((team, index) => index === teamIndex
      ? { ...team, members: team.members.filter((member) => String(member.id) !== String(memberId)) }
      : team));
  }

  function renameTeam(index, name) {
    updateTeams((current) => current.map((team, position) => position === index ? { ...team, name } : team));
  }

  function addManualTeam() {
    updateTeams((current) => [...current, { name: `Team ${current.length + 1}`, members: [], skills: [] }]);
  }

  function removeEmptyTeam(index) {
    updateTeams((current) => current.length > 1 && current[index]?.members.length === 0 ? current.filter((_, position) => position !== index) : current);
  }

  async function confirm() {
    setBusy(true);
    setError("");
    try {
      await onSave({
        eventId,
        teams: teams.map((team) => ({ name: team.name.trim(), memberIds: team.members.map((member) => member.id) })),
      });
      const placedCount = teams.reduce((total, team) => total + team.members.length, 0);
      setSaved(`${teams.length} ${teams.length === 1 ? "team" : "teams"} confirmed for ${placedCount} ${placedCount === 1 ? "member" : "members"}${event ? ` in ${event.title}` : ""}.`);
      setTeams(null);
      setEdited(false);
    } catch (saveError) {
      setError(saveError.message || "The team placements could not be saved.");
    } finally {
      setBusy(false);
    }
  }

  if (!hackathons.length) {
    return <Card><EmptyState title="No placement activity is available" text="The existing placement service requires an activity. Ask an administrator to configure an eligible division activity." /></Card>;
  }

  if (!members.length && !teams) {
    return <Card>
      {saved && <p className="success" role="status">{saved}</p>}
      <EmptyState title="No approved individual members are waiting" text="Pending applications, declined applicants, and members of group applications are not included here." />
    </Card>;
  }

  return (
    <Card className="team-placement">
      {saved && <p className="success" role="status">{saved}</p>}
      <div className="team-placement-toolbar">
        <label className="grow">Related activity
          <select className="field" value={eventId} onChange={(e) => setEventId(e.target.value)}>
            {hackathons.map((item) => <option key={item.id} value={item.id}>{item.title} · {formatDate(item.date)}</option>)}
          </select>
        </label>
        <label>Number of suggested teams
          <select className="field" value={Math.min(teamCount, Math.max(1, members.length))} onChange={(e) => {
            if (edited && !window.confirm("Changing the team count will discard your manual team changes. Continue?")) return;
            setTeamCount(Number(e.target.value));
            setTeams(null);
            setEdited(false);
          }}>
            {Array.from({ length: Math.max(1, members.length) }, (_, index) => index + 1).map((count) => <option key={count} value={count}>{count}</option>)}
          </select>
        </label>
      </div>
      <p className="muted team-placement-help">The requested team count controls the suggestion only. Review and adjust every placement before confirming it.</p>

      {(mode === "development" && skillOptions.length > 0 || roleOptions.length > 0) && (
        <div className="team-matcher-options">
          {mode === "development" && skillOptions.length > 0 && <div className="skill-picker">
            <b>Skills to cover</b>
            <div className="muted">Select the skills you want represented across the suggested teams.</div>
            <div className="chips">
              {skillOptions.map((skill) => <button type="button" key={skill} className="chip" aria-pressed={requiredSkills.includes(skill)} onClick={() => toggleOption(setRequiredSkills, requiredSkills, skill)}>{skill}</button>)}
            </div>
          </div>}
          {roleOptions.length > 0 && <div className="skill-picker">
            <b>Preferred responsibilities to cover</b>
            <div className="muted">Use the preferences recorded on applications to balance team contributions.</div>
            <div className="chips">
              {roleOptions.map((role) => <button type="button" key={role} className="chip" aria-pressed={requiredResponsibilities.includes(role)} onClick={() => toggleOption(setRequiredResponsibilities, requiredResponsibilities, role)}>{role}</button>)}
            </div>
          </div>}
        </div>
      )}

      {!teams && <>
        <p className="muted">{members.length} approved individual {members.length === 1 ? "member is" : "members are"} waiting for placement.</p>
        <div className="team-unassigned-list">
          {members.map((member) => (
            <div className="member-line" key={member.id}>
              <span className="row-main team-member-identity"><Avatar name={member.name} size={34} /><span><b>{member.name}</b><small className="muted">{member.experienceLevel ?? member.level ?? "Experience not recorded"}</small></span></span>
              <span className="team-member-tags">{skillsOf([member]).map((skill) => <Tag key={skill}>{skill}</Tag>)}</span>
            </div>
          ))}
        </div>
        <div className="actions" style={{ marginTop: 14 }}><Button onClick={suggest}>Suggest {noun}s</Button></div>
      </>}

      {teams && <>
        <div className="team-suggestion-heading">
          <div><h3>Review team suggestions</h3><p className="muted">Nothing is assigned until you confirm these teams.</p></div>
          <Button variant="outline" disabled={busy} onClick={suggest}>Regenerate suggestions</Button>
        </div>
        <div className="team-grid">
          {teams.map((team, teamIndex) => {
            const detail = describeMatch(team, mode, requiredSkills, requiredResponsibilities);
            return <section className="team-card team-suggestion-card" key={`${team.name}-${teamIndex}`}>
              <div className="team-card-heading">
                <label className="team-name-field"><span>Proposed team name</span><input className="field" value={team.name} onChange={(e) => renameTeam(teamIndex, e.target.value)} /></label>
                {team.members.length === 0 && teams.length > 1 && <Button size="sm" variant="outline" onClick={() => removeEmptyTeam(teamIndex)}>Remove empty team</Button>}
              </div>
              <p className="team-match-explanation">{detail.explanation}</p>
              <div className="team-match-summary">
                {mode === "development" && team.skills.length > 0 && <div><b>Development skills represented</b><div>{team.skills.map((skill) => <Tag key={skill}>{skill}</Tag>)}</div></div>}
                {detail.interests.length > 0 && <div><b>Interests</b><div>{detail.interests.map((interest) => <Tag outline key={interest}>{interest}</Tag>)}</div></div>}
                {detail.learningNeeds.length > 0 && <div><b>Learning needs and goals</b><div>{detail.learningNeeds.map((need) => <Tag outline key={need}>{need}</Tag>)}</div></div>}
                {detail.preferences.length > 0 && <div><b>Member preferences</b><div>{detail.preferences.map((preference) => <Tag outline key={preference}>{preference}</Tag>)}</div></div>}
                <div><b>Experience distribution</b><p className="muted">{detail.experience}</p></div>
                {mode === "competitive" && detail.abilityScores.length > 0 && <div><b>Recorded problem-solving scores</b><p className="muted">{detail.abilityScores.join(", ")}</p></div>}
              </div>
              {detail.concerns.length > 0 && <div className="team-concerns" role="status"><b>Review points</b><ul>{detail.concerns.map((concern) => <li key={concern}>{concern}</li>)}</ul></div>}
              {team.members.map((member) => (
                <div className="member-line" key={member.id}>
                  <span className="row-main team-member-identity"><Avatar name={member.name} size={32} /><span><b>{member.name}</b><small className="muted">{member.experienceLevel ?? member.level ?? "Experience not recorded"}</small></span></span>
                  <div className="team-member-actions">
                    <select className="field compact" aria-label={`Move ${member.name} to another team`} value={teamIndex} onChange={(e) => move(member, teamIndex, Number(e.target.value))}>
                      {teams.map((item, index) => <option key={`${item.name}-${index}`} value={index}>{item.name || `Team ${index + 1}`}</option>)}
                    </select>
                    <Button size="sm" variant="outline" onClick={() => removeMember(member.id, teamIndex)}>Remove</Button>
                  </div>
                </div>
              ))}
              {available.length > 0 && <label className="team-add-member">Add an unassigned member
                <select className="field" value="" onChange={(e) => addMember(e.target.value, teamIndex)}>
                  <option value="">Choose a member</option>
                  {available.map((member) => <option key={member.id} value={member.id}>{member.name}</option>)}
                </select>
              </label>}
            </section>;
          })}
        </div>
        <div className="team-suggestion-actions">
          <Button variant="outline" disabled={busy} onClick={addManualTeam}>Create a team manually</Button>
          {available.length > 0 && <p className="muted">{available.length} member{available.length === 1 ? " remains" : "s remain"} unassigned and will stay in the placement queue.</p>}
          {hasEmptyTeam && <p className="error" role="alert">Every team must have at least one member before placement can be confirmed.</p>}
          {incompleteSkills > 0 && <p className="muted" role="status">{incompleteSkills} {incompleteSkills === 1 ? "team is" : "teams are"} missing one or more selected skills. Review the suggestion before confirming.</p>}
          {error && <p className="error" role="alert">{error}</p>}
          <div className="actions">
            <Button disabled={busy || hasEmptyTeam || teams.some((team) => !team.name.trim())} onClick={confirm}>{busy ? "Saving…" : "Confirm team placements"}</Button>
            <Button variant="outline" disabled={busy} onClick={() => {
              if (edited && !window.confirm("Cancel and discard your manual team changes?")) return;
              setTeams(null);
              setEdited(false);
            }}>Cancel suggestions</Button>
          </div>
        </div>
      </>}
    </Card>
  );
}
