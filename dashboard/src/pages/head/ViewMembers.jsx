import PageBanner from "../../components/common/PageBanner";
import SectionTabs from "../../components/common/SectionTabs";
import MemberTable from "../../features/members/MemberTable";
import { useAuth } from "../../context/AuthContext";
import useFetch from "../../hooks/useFetch";
import { getMembers } from "../../services/members";

const TABS = [
  { label: "View Members", to: "/head/members" },
  { label: "Applications", to: "/head/applications" },
  { label: "Responsibilities", to: "/head/responsibilities" },
  { label: "Member Progress", to: "/head/member-progress" },
];

export default function ViewMembers() {
  const { user } = useAuth();
  const members = useFetch(() => getMembers({ division: user.division }), [user.division]);

  return (
    <>
      <PageBanner title="View Members" subtitle="Everyone in your division." chips={[`${members.data?.length ?? 0} members`]} />
      <SectionTabs tabs={TABS} />
      {members.loading && !members.data && <p className="muted">Loading…</p>}
      {members.error && <p className="error" role="alert">{members.error}</p>}
      {members.data && <MemberTable members={members.data} showDivision={false} />}
    </>
  );
}
