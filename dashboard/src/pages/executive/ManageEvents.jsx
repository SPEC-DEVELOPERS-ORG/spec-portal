import PageBanner from "../../components/common/PageBanner";
import EventForm from "../../features/events/EventForm";
import EventList from "../../features/events/EventList";
import useFetch from "../../hooks/useFetch";
import { createEvent, deleteEvent, getEvents } from "../../services/events";

export default function ManageEvents() {
  const events = useFetch(getEvents);

  async function handleCreate(data) {
    await createEvent(data);
    events.reload();
  }

  async function handleDelete(id) {
    await deleteEvent(id);
    events.reload();
  }

  const hackathons = events.data?.filter((e) => e.type === "hackathon").length ?? 0;

  return (
    <>
      <PageBanner title="Manage Events" subtitle="Create events for everyone or for one division." chips={[`${events.data?.length ?? 0} events`, `${hackathons} hackathons`]} />

      <h2 className="section">Add an event</h2>
      <EventForm onCreate={handleCreate} />

      <h2 className="section">Events</h2>
      {events.loading && !events.data && <p className="muted">Loading…</p>}
      {events.error && <p className="error" role="alert">{events.error}</p>}
      {events.data && <EventList events={events.data} onDelete={handleDelete} />}
    </>
  );
}
