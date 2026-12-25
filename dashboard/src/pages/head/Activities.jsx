import PageBanner from "../../components/common/PageBanner";
import SectionTabs from "../../components/common/SectionTabs";
import Card from "../../components/Card";
import ConfirmButton from "../../components/common/ConfirmButton";
import EmptyState from "../../components/common/EmptyState";
import SimpleForm from "../../components/common/SimpleForm";
import Tag from "../../components/common/Tag";
import useFetch from "../../hooks/useFetch";
import { createActivity, deleteActivity, getActivities, getTraining } from "../../services/division";
import { formatDate } from "../../utils/format";

const TABS = [
  { label: "Manage Activities", to: "/head/activities" },
  { label: "Create Activity", to: "/head/activities/create" },
  { label: "Activity Schedule", to: "/head/schedule" },
];
const TYPES = ["Session", "Challenge", "Competition", "Hackathon", "Social"].map((t) => ({ id: t, name: t }));
const FIELDS = [
  { name: "title", label: "Title", required: true },
  { name: "type", label: "Type", type: "select", options: TYPES },
  { name: "date", label: "Date", type: "date", required: true },
  { name: "time", label: "Time", type: "time", required: true },
  { name: "place", label: "Place", required: true },
];
const TITLES = { manage: "Manage Activities", create: "Create Activity", schedule: "Activity Schedule" };
const today = () => new Date().toISOString().slice(0, 10);

// tab: "manage" | "create" | "schedule"
export default function Activities({ tab = "manage" }) {
  const activities = useFetch(getActivities);
  const training = useFetch(getTraining);

  async function handleCreate(data) {
    await createActivity(data);
    activities.reload();
  }

  const upcoming = activities.data && training.data
    ? [...activities.data.map((a) => ({ ...a, kind: "Activity" })), ...training.data.map((t) => ({ ...t, kind: "Training" }))]
        .filter((s) => s.date >= today())
        .sort((a, b) => (`${a.date} ${a.time}` < `${b.date} ${b.time}` ? -1 : 1))
    : null;

  return (
    <>
      <PageBanner title={TITLES[tab]} subtitle="Plan and organize what your division does." chips={[`${activities.data?.length ?? 0} activities`]} />
      <SectionTabs tabs={TABS} />

      {tab === "create" && <SimpleForm fields={FIELDS} onSubmit={handleCreate} submitLabel="Create activity" successText="Activity created. See it in Manage Activities." />}

      {tab === "manage" && (
        <>
          {activities.loading && !activities.data && <p className="muted">Loading…</p>}
          {activities.error && <p className="error" role="alert">{activities.error}</p>}
          {activities.data && (
            <Card>
              {activities.data.length === 0 && <EmptyState title="No activities yet" text="Create the first one." />}
              {activities.data.map((a) => (
                <div className="event-row" key={a.id}>
                  <div className="event-date">{formatDate(a.date)}</div>
                  <div style={{ flex: 1 }}>
                    <b>{a.title}</b>
                    <div className="muted">{a.time} · {a.place}</div>
                    <Tag>{a.type}</Tag>
                  </div>
                  <ConfirmButton label="Delete" confirmLabel="Confirm delete" onConfirm={async () => { await deleteActivity(a.id); activities.reload(); }} />
                </div>
              ))}
            </Card>
          )}
        </>
      )}

      {tab === "schedule" && (
        <>
          {!upcoming && <p className="muted">Loading…</p>}
          {upcoming && (
            <Card>
              {upcoming.length === 0 && <EmptyState title="Nothing scheduled" text="Upcoming activities and training sessions appear here." />}
              {upcoming.map((s) => (
                <div className="event-row" key={`${s.kind}-${s.id}`}>
                  <div className="event-date">{formatDate(s.date)}</div>
                  <div>
                    <b>{s.title}</b>
                    <div className="muted">{s.time} · {s.place}</div>
                    <Tag outline>{s.kind}</Tag>
                  </div>
                </div>
              ))}
            </Card>
          )}
        </>
      )}
    </>
  );
}
