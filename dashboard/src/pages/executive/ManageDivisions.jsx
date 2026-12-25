import PageBanner from "../../components/common/PageBanner";
import DivisionCard from "../../features/divisions/DivisionCard";
import useFetch from "../../hooks/useFetch";
import { assignLead, getDivisions } from "../../services/divisions";

export default function ManageDivisions() {
  const divisions = useFetch(getDivisions);

  async function handleAssign(id, member) {
    await assignLead(id, member);
    divisions.reload();
  }

  return (
    <>
      <PageBanner title="Manage Divisions" subtitle="The leads, members and mentors of each division." chips={[`${divisions.data?.length ?? 0} divisions`]} />

      {divisions.loading && !divisions.data && <p className="muted">Loading…</p>}
      {divisions.error && <p className="error" role="alert">{divisions.error}</p>}
      {divisions.data && (
        <div className="two-col">
          {divisions.data.map((d) => <DivisionCard key={d.id} division={d} onAssign={handleAssign} />)}
        </div>
      )}
    </>
  );
}
