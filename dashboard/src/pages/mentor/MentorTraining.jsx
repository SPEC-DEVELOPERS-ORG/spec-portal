import PageBanner from "../../components/common/PageBanner";
import SectionTabs from "../../components/common/SectionTabs";
import Card from "../../components/Card";
import EmptyState from "../../components/common/EmptyState";
import SimpleForm from "../../components/common/SimpleForm";
import useFetch from "../../hooks/useFetch";
import { createMentorTraining, getMentorTraining } from "../../services/mentor";
import { formatDate } from "../../utils/format";

const TABS = [
  { label: "Training History", to: "/mentor/training" },
  { label: "Create Training", to: "/mentor/training/create" },
];
const FIELDS = [
  { name: "title", label: "Title", required: true },
  { name: "date", label: "Date", type: "date", required: true },
  { name: "time", label: "Time", type: "time", required: true },
  { name: "place", label: "Place", required: true },
  { name: "topic", label: "Topic", placeholder: "What will be covered?" },
];

// tab: "history" | "create"
export default function MentorTraining({ tab = "history" }) {
  const sessions = useFetch(getMentorTraining);
  const history = [...(sessions.data ?? [])].sort((a, b) => `${b.date} ${b.time}`.localeCompare(`${a.date} ${a.time}`));

  async function handleCreate(data) {
    await createMentorTraining(data);
    sessions.reload();
  }

  return (
    <>
      <PageBanner title={tab === "create" ? "Create Training" : "Training History"} subtitle="Training sessions and workshops you run or support." chips={[`${history.length} sessions`]} />
      <SectionTabs tabs={TABS} />
      {tab === "create" && <SimpleForm fields={FIELDS} onSubmit={handleCreate} submitLabel="Create training" successText="Training created. See it in Training History." />}
      {tab === "history" && (
        <>
          {sessions.loading && !sessions.data && <p className="muted">Loading…</p>}
          {sessions.error && <p className="error" role="alert">{sessions.error}</p>}
          {sessions.data && (
            <Card>
              {history.length === 0 && <EmptyState title="No training yet" text="Create your first session." />}
              {history.map((s) => (
                <div className="event-row" key={s.id}>
                  <div className="event-date">{formatDate(s.date)}</div>
                  <div style={{ flex: 1 }}>
                    <b>{s.title}</b>
                    <div className="muted">{s.time} · {s.place}{s.topic ? ` · ${s.topic}` : ""}</div>
                  </div>
                  <small className="muted">{s.attendees} attended</small>
                </div>
              ))}
            </Card>
          )}
        </>
      )}
    </>
  );
}
