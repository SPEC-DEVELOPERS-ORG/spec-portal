import { useState } from "react";
import PageBanner from "../../components/common/PageBanner";
import JoinRequestList from "../../features/members/JoinRequestList";
import MemberTable from "../../features/members/MemberTable";
import { DIVISIONS, divisionName } from "../../config/divisions";
import useFetch from "../../hooks/useFetch";
import { decideRequest, getJoinRequests, getMembers } from "../../services/members";
import "../../features/members/applications.css";

export default function ManageMembers() {
  const [selectedDivision, setSelectedDivision] = useState(DIVISIONS[0]?.id ?? "");
  const requests = useFetch(getJoinRequests);
  const members = useFetch(getMembers);

  async function handleDecision(id, decision, registrationType) {
    await decideRequest(id, decision, selectedDivision, registrationType);
    requests.reload();
    members.reload();
  }

  const pending = requests.data?.length ?? 0;
  const total = members.data?.length ?? 0;
  const divisionRequests = requests.data?.filter(
    (request) => request.division === selectedDivision
  ) ?? [];

  return (
    <>
      <PageBanner title="Manage Members" subtitle="Review applications by division and see all members." chips={[`${pending} pending`, `${total} members`]} />

      <h2 className="section">Join requests</h2>
      <p className="muted" role="status">Registration availability is not configured in this dashboard.</p>
      {requests.loading && !requests.data && <p className="muted">Loading…</p>}
      {requests.error && <p className="error" role="alert">{requests.error}</p>}
      {requests.data && (
        <>
          <div className="application-division-tabs" role="tablist" aria-label="Applications by division">
            {DIVISIONS.map((division) => {
              const count = requests.data.filter((request) => request.division === division.id).length;
              const selected = selectedDivision === division.id;
              return (
                <button
                  key={division.id}
                  id={`application-tab-${division.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="application-division-panel"
                  className={selected ? "is-active" : ""}
                  onClick={() => setSelectedDivision(division.id)}
                  onKeyDown={(event) => {
                    const currentIndex = DIVISIONS.findIndex((item) => item.id === division.id);
                    const nextIndex = event.key === "ArrowRight"
                      ? (currentIndex + 1) % DIVISIONS.length
                      : event.key === "ArrowLeft"
                        ? (currentIndex - 1 + DIVISIONS.length) % DIVISIONS.length
                        : event.key === "Home"
                          ? 0
                          : event.key === "End"
                            ? DIVISIONS.length - 1
                            : currentIndex;
                    if (nextIndex === currentIndex) return;
                    event.preventDefault();
                    const nextDivision = DIVISIONS[nextIndex];
                    setSelectedDivision(nextDivision.id);
                    document.getElementById(`application-tab-${nextDivision.id}`)?.focus();
                  }}
                >
                  <span>{division.name}</span>
                  <span className="application-tab-count">{count}</span>
                </button>
              );
            })}
          </div>
          <section
            id="application-division-panel"
            className="application-division-panel"
            role="tabpanel"
            aria-labelledby={`application-tab-${selectedDivision}`}
            tabIndex={0}
          >
            <h3>{DIVISIONS.find((division) => division.id === selectedDivision)?.name} applications</h3>
            <JoinRequestList
              requests={divisionRequests}
              onDecide={handleDecision}
              emptyText={`No pending applications for ${divisionName(selectedDivision)}.`}
            />
          </section>
        </>
      )}

      <h2 className="section">Members</h2>
      {members.loading && !members.data && <p className="muted">Loading…</p>}
      {members.error && <p className="error" role="alert">{members.error}</p>}
      {members.data && <MemberTable members={members.data} />}
    </>
  );
}
