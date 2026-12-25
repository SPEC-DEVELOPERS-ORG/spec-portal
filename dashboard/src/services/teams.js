import { api, mockReply, USE_MOCK } from "./api";
import { memberDb } from "./mock/members";
import { teamDb } from "./mock/teams";
import { eventDb } from "./mock/events";

// Expected backend routes (scoped by the login token, like members):
//   GET  /teams/solo-members   -> approved individual members without a confirmed team
//   GET  /teams/hackathons     -> [{ id, title, date }]                      hackathons the division can enter
//   POST /teams/placements     body { eventId, teams: [{ name, memberIds: [] }] }
//        The backend should save confirmed teams, notify members, and reject ineligible or already placed members.

export function getSoloMembers({ division } = {}) {
  if (!USE_MOCK) return api("/teams/solo-members");
  const list = memberDb.members.filter((member) => {
    const individual = !["group", "team"].includes(String(member.registrationType ?? member.applyType ?? "individual").toLowerCase());
    return teamDb.soloIds.some((id) => String(id) === String(member.id)) &&
      individual &&
      !member.teamId &&
      (!division || member.division === division);
  });
  return mockReply(list);
}

// Hackathons come from the events a division can enter (type "hackathon").
export const getHackathons = ({ division } = {}) =>
  USE_MOCK
    ? mockReply(
        eventDb.events
          .filter((e) => e.type === "hackathon" && (!division || e.division === "all" || e.division === division))
          .map(({ id, title, date }) => ({ id, title, date }))
      )
    : api("/teams/hackathons");

export async function saveTeams({ eventId, teams, division }) {
  if (!Array.isArray(teams) || teams.length === 0) throw new Error("Add at least one team before confirming placement.");

  const memberIds = teams.flatMap((team) => team.memberIds ?? []);
  if (new Set(memberIds.map(String)).size !== memberIds.length) {
    throw new Error("A member can only be placed in one team.");
  }
  if (teams.some((team) => !String(team.name ?? "").trim() || !Array.isArray(team.memberIds) || team.memberIds.length === 0)) {
    throw new Error("Give every confirmed team a name and at least one member.");
  }

  if (!USE_MOCK) return api("/teams/placements", { method: "POST", body: { eventId, teams } });

  const eligible = memberDb.members.filter((member) =>
    teamDb.soloIds.some((id) => String(id) === String(member.id)) &&
    !member.teamId &&
    (!division || member.division === division)
  );
  const eligibleIds = new Set(eligible.map((member) => String(member.id)));
  if (memberIds.some((id) => !eligibleIds.has(String(id)))) {
    throw new Error("One or more members are no longer available for placement in this division. Refresh the list and try again.");
  }

  const createdAt = new Date().toISOString();
  const created = teams.map((team, index) => {
    const id = Date.now() + index;
    teamDb.placements.push({
      id,
      eventId: eventId || null,
      eventTitle: eventDb.events.find((event) => String(event.id) === String(eventId))?.title ?? "",
      division: division ?? eligible.find((member) => String(member.id) === String(team.memberIds[0]))?.division,
      name: String(team.name).trim(),
      source: "individual",
      status: "approved",
      memberIds: [...team.memberIds],
      responsibilities: {},
      createdAt,
      history: [{ action: "placement-confirmed", date: createdAt }],
    });
    return id;
  });

  const placed = new Set(memberIds.map(String));
  memberDb.members.forEach((member) => {
    const teamIndex = teams.findIndex((team) => team.memberIds.some((id) => String(id) === String(member.id)));
    if (teamIndex === -1) return;
    member.teamId = created[teamIndex];
    member.placementStatus = "assigned";
  });
  teamDb.soloIds = teamDb.soloIds.filter((id) => !placed.has(String(id)));
  return mockReply({ ok: true, teamIds: created }, 400);
}
