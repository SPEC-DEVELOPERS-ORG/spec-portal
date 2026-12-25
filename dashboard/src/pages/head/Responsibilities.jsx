import { useState } from "react";
import PageBanner from "../../components/common/PageBanner";
import SectionTabs from "../../components/common/SectionTabs";
import Avatar from "../../components/Avatar";
import Button from "../../components/common/Button";
import Card from "../../components/Card";
import EmptyState from "../../components/common/EmptyState";
import Table from "../../components/common/Table";
import { useAuth } from "../../context/AuthContext";
import useFetch from "../../hooks/useFetch";
import { getTeams, setResponsibility } from "../../services/division";

const TABS = [
  { label: "View Members", to: "/head/members" },
  { label: "Applications", to: "/head/applications" },
  { label: "Responsibilities", to: "/head/responsibilities" },
  { label: "Member Progress", to: "/head/member-progress" },
];

export default function Responsibilities() {
  const { user } = useAuth();
  const teams = useFetch(() => user?.division ? getTeams({ division: user.division }) : Promise.resolve([]), [user?.division]);
  const [drafts, setDrafts] = useState({});
  const [busyKey, setBusyKey] = useState("");
  const [saved, setSaved] = useState("");
  const [error, setError] = useState("");

  const rows = (teams.data ?? [])
    .filter((team) => team.status === "approved")
    .flatMap((team) => (team.members ?? []).map((member) => ({ team, member, key: `${team.id}:${member.id}` })));

  async function save(team, member, key) {
    setBusyKey(key);
    setError("");
    setSaved("");
    try {
      await setResponsibility(member.id, drafts[key] ?? member.responsibility ?? "", user.division);
      setSaved(`Saved ${member.name}'s responsibility in ${team.name}.`);
      teams.reload();
    } catch (saveError) {
      setError(saveError.message);
    } finally {
      setBusyKey("");
    }
  }

  return (
    <>
      <PageBanner title="Team Responsibilities" subtitle="Assign a contribution within a confirmed team. These are team responsibilities, not permanent personal titles." />
      <SectionTabs tabs={TABS} />
      {teams.loading && !teams.data && <p className="muted">Loading confirmed teams…</p>}
      {(teams.error || error) && <p className="error" role="alert">{teams.error || error}</p>}
      {saved && <p className="success" role="status">{saved}</p>}
      {teams.data && (rows.length ? <Card>
        <Table head={["Team", "Member", "Team responsibility", ""]}>
          {rows.map(({ team, member, key }) => <tr key={key}>
            <td><b>{team.name}</b></td>
            <td><span className="row-main" style={{ alignItems: "center" }}><Avatar name={member.name} size={32} />{member.name}</span></td>
            <td><input className="field" aria-label={`Team responsibility for ${member.name}`} placeholder="For example, session facilitator" value={drafts[key] ?? member.responsibility ?? ""} onChange={(event) => setDrafts((current) => ({ ...current, [key]: event.target.value }))} /></td>
            <td><Button size="sm" disabled={busyKey === key} onClick={() => save(team, member, key)}>{busyKey === key ? "Saving…" : "Save"}</Button></td>
          </tr>)}
        </Table>
      </Card> : <Card><EmptyState title="No confirmed team members yet" text="Team responsibilities can be assigned after group approval or individual placement is confirmed." /></Card>)}
    </>
  );
}
