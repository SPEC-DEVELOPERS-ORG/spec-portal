import { api, mockReply, USE_MOCK } from "./api";
import { eventDb } from "./mock/events";

// Expected backend routes:
//   GET    /events        -> [{ id, title, date: "YYYY-MM-DD", place, division: "all" | "dev" | ..., type }]
//   POST   /events        body { title, date, place, division, type }
//   DELETE /events/:id
// An executive gets every event. A division lead gets "all" plus their own division (from the token).

export const getEvents = ({ division } = {}) => {
  if (!USE_MOCK) return api("/events");
  const list = eventDb.events.filter((e) => !division || e.division === "all" || e.division === division);
  return mockReply([...list].sort((a, b) => (a.date < b.date ? -1 : 1)));
};

export async function createEvent(data) {
  if (!USE_MOCK) return api("/events", { method: "POST", body: data });
  eventDb.events.push({ id: Date.now(), ...data });
  return mockReply({ ok: true }, 300);
}

export async function deleteEvent(id) {
  if (!USE_MOCK) return api(`/events/${id}`, { method: "DELETE" });
  eventDb.events = eventDb.events.filter((e) => e.id !== id);
  return mockReply({ ok: true }, 300);
}
