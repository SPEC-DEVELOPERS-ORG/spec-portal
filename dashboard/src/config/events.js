import { DIVISIONS } from "./divisions";

export const EVENT_TYPES = [
  { id: "hackathon", name: "Hackathon" },
  { id: "workshop", name: "Workshop" },
  { id: "contest", name: "Contest" },
  { id: "meeting", name: "Meeting" },
];

export const typeName = (id) => EVENT_TYPES.find((t) => t.id === id)?.name ?? id;

// "all" means everyone, otherwise one division
export const AUDIENCES = [{ id: "all", name: "Everyone" }, ...DIVISIONS];
export const audienceName = (id) => AUDIENCES.find((a) => a.id === id)?.name ?? id;
