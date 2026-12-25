import { api, mockReply, USE_MOCK } from "./api";
import { memberDb } from "./mock/members";
import { teamDb } from "./mock/teams";

// Expected backend routes (agree these with the backend person):
//   GET   /members/requests               -> pending records with registrationType and submitted application fields
//   PATCH /members/requests/:id           body { decision: "accepted" | "declined" }
//   GET   /members                        -> [{ id, name, division, skills[], level, joined }]

export async function getJoinRequests({ division } = {}) {
  const requests = USE_MOCK
    ? await mockReply(memberDb.requests)
    : await api("/members/requests");

  return requests.filter((request) => {
    const status = String(request.status || "pending").toLowerCase();
    return status === "pending" && (!division || request.division === division);
  }).map((request) => ({
    ...request,
    // Existing records predate the registration-type field and followed the individual flow.
    registrationType: request.registrationType ?? request.applyType ?? request.type ?? "individual",
  }));
}

export const getMembers = ({ division } = {}) => (USE_MOCK
  ? mockReply(memberDb.members.filter((member) => !division || member.division === division))
  : api("/members"));

export async function decideRequest(id, decision, division, registrationType) {
  if (!["accepted", "declined"].includes(decision)) {
    throw new Error("Choose accepted or declined.");
  }
  const normalizedType = String(registrationType ?? "").toLowerCase().replace(/[\s_-]+/g, " ").trim();
  if (/^(group|team)( application)?$/.test(normalizedType)) {
    throw new Error("Group applications must be decided as one team in Team Management.");
  }
  if (!USE_MOCK) return api(`/members/requests/${id}`, { method: "PATCH", body: { decision } });

  const index = memberDb.requests.findIndex(
    (request) => request.id === id && (!division || request.division === division)
  );
  if (index === -1) throw new Error("This request was already handled.");
  const req = memberDb.requests[index];
  if (String(req.status || "pending").toLowerCase() !== "pending") {
    throw new Error("This request was already handled.");
  }
  memberDb.requests[index] = { ...req, status: decision };
  if (decision === "accepted") {
    const memberId = Date.now();
    const joined = new Date().toISOString().slice(0, 10);
    memberDb.members.unshift({
      ...req,
      id: memberId,
      name: req.name ?? req.fullName,
      division: req.division,
      registrationType: "individual",
      applicationId: req.id,
      applicationStatus: "approved",
      applicationData: structuredClone(req),
      placementStatus: "unassigned",
      level: req.level ?? req.experienceLevel ?? "beginner",
      joined,
    });
    if (!teamDb.soloIds.some((id) => String(id) === String(memberId))) teamDb.soloIds.push(memberId);
  }
  return mockReply({ ok: true }, 400);
}
