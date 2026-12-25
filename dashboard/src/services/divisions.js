import { api, mockReply, USE_MOCK } from "./api";
import { divisionDb } from "./mock/divisions";

// Expected backend routes:
//   GET /divisions                 -> [{ id, description, lead: { id, name }, members, mentors, projects }]
//   PUT /divisions/:id/lead        body { memberId }   (executive only; the member must belong to that division)

export const getDivisions = () => (USE_MOCK ? mockReply(divisionDb.divisions) : api("/divisions"));

export async function assignLead(divisionId, member) {
  if (!USE_MOCK) return api(`/divisions/${divisionId}/lead`, { method: "PUT", body: { memberId: member.id } });
  const d = divisionDb.divisions.find((x) => x.id === divisionId);
  if (!d) throw new Error("Division not found.");
  d.lead = { id: member.id, name: member.name };
  return mockReply({ ok: true }, 300);
}
