import PageBanner from "../../components/common/PageBanner";
import SectionTabs from "../../components/common/SectionTabs";
import JoinRequestList from "../../features/members/JoinRequestList";
import { useAuth } from "../../context/AuthContext";
import useFetch from "../../hooks/useFetch";
import { decideRequest, getJoinRequests } from "../../services/members";
import { DIVISIONS, divisionName } from "../../config/divisions";

const TABS = [
  { label: "View Members", to: "/head/members" },
  { label: "Applications", to: "/head/applications" },
  { label: "Responsibilities", to: "/head/responsibilities" },
  { label: "Member Progress", to: "/head/member-progress" },
];

export default function Applications() {
  const { user } = useAuth();
  const division = DIVISIONS.find((item) => item.id === user.division);
  const requests = useFetch(
    () => division ? getJoinRequests({ division: division.id }) : Promise.resolve([]),
    [division?.id]
  );

  async function handleDecision(id, decision, registrationType) {
    await decideRequest(id, decision, division?.id, registrationType);
    requests.reload();
  }

  return (
    <>
      <PageBanner
        title={division ? `${divisionName(division.id)} Applications` : "Applications"}
        subtitle="Review applications submitted to your assigned division."
        chips={[`${requests.data?.length ?? 0} waiting`]}
      />
      <SectionTabs tabs={TABS} />
      <p className="muted" role="status">Registration availability is not configured in this dashboard.</p>
      <p className="muted">An accepted individual waits in Team Management to be placed in a team. An accepted group goes to Team Management to be reviewed as a team.</p>
      {!division && <p className="error" role="alert">Your account does not have a configured division, so applications cannot be shown.</p>}
      {requests.loading && !requests.data && <p className="muted">Loading…</p>}
      {requests.error && <p className="error" role="alert">{requests.error}</p>}
      {division && requests.data && <JoinRequestList requests={requests.data} onDecide={handleDecision} />}
    </>
  );
}
