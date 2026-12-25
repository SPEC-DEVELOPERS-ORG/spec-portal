import PageBanner from "../../components/common/PageBanner";
import SectionTabs from "../../components/common/SectionTabs";
import Card from "../../components/Card";
import ConfirmButton from "../../components/common/ConfirmButton";
import EmptyState from "../../components/common/EmptyState";
import SimpleForm from "../../components/common/SimpleForm";
import useFetch from "../../hooks/useFetch";
import { createTraining, deleteTraining, getTraining } from "../../services/division";
import { formatDate } from "../../utils/format";

const TABS = [
  { label: "Manage Training", to: "/head/training" },
  { label: "Create Training", to: "/head/training/create" },
];
const FIELDS = [
  { name: "title", label: "Title", required: true },
  { name: "trainer", label: "Trainer", required: true },
  { name: "date", label: "Date", type: "date", required: true },
  { name: "time", label: "Time", type: "time", required: true },
  { name: "place", label: "Place", required: true },
  { name: "topic", label: "Topic", placeholder: "What will be covered?" },
];

// tab: "manage" | "create"
export default function Training({ tab = "manage" }) {
  const sessions = useFetch(getTraining);

  async function handleCreate(data) {
    await createTraining(data);
    sessions.reload();
  }

  return (
    <>
      <PageBanner title={tab === "create" ? "Create Training" : "Manage Training"} subtitle="Technical training sessions and workshops." chips={[`${sessions.data?.length ?? 0} sessions`]} />
      <SectionTabs tabs={TABS} />

      {tab === "create" && <SimpleForm fields={FIELDS} onSubmit={handleCreate} submitLabel="Create training" successText="Training created. See it in Manage Training." />}

      {tab === "manage" && (
        <>
          {sessions.loading && !sessions.data && <p className="muted">Loading…</p>}
          {sessions.error && <p className="error" role="alert">{sessions.error}</p>}
          {sessions.data && (
            <Card>
              {sessions.data.length === 0 && <EmptyState title="No training yet" text="Create the first session." />}
              {sessions.data.map((s) => (
                <div className="event-row" key={s.id}>
                  <div className="event-date">{formatDate(s.date)}</div>
                  <div style={{ flex: 1 }}>
                    <b>{s.title}</b>
                    <div className="muted">{s.time} · {s.place} · Trainer: {s.trainer}</div>
                    {s.topic && <div className="muted">{s.topic}</div>}
                  </div>
                  <ConfirmButton label="Delete" confirmLabel="Confirm delete" onConfirm={async () => { await deleteTraining(s.id); sessions.reload(); }} />
                </div>
              ))}
            </Card>
          )}
        </>
      )}
    </>
  );
}
