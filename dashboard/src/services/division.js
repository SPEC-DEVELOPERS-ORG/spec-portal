import { api, mockReply, USE_MOCK } from "./api";
import { headDb } from "./mock/head";
import { memberDb } from "./mock/members";
import { projectDb } from "./mock/projects";
import { teamDb } from "./mock/teams";

// Everything the Division Head pages need besides members, requests, projects and team placement.
// The backend must scope every route to the division of the logged-in head (from the token).
//
//   GET    /division/overview
//   GET/POST/DELETE /division/activities        { title, type, date, time, place }
//   GET/POST/DELETE /division/training          { title, date, time, place, trainer, topic }
//   GET/POST/DELETE /division/materials         { title, type, link }
//   GET    /division/progress                   -> [{ memberId, attendance?, projects?, team?, roadmap? }]
//   Progress is returned as evidence records. Do not infer a score or a status from missing data.
//   PUT    /division/responsibilities/:memberId body { responsibility } (confirmed team members only)
//   GET    /division/attendance/:sessionKey     -> { [memberId]: true }      PUT same path body { marks }
//   GET/PUT /division/projects/:id/members      body { memberIds }
//   GET/POST /division/reports                  { period, highlights, challenges, plans }
//   GET    /division/teams                      -> pending group applications and confirmed teams for the logged-in Head
//   PATCH  /division/teams/:id                  body { decision: "approved" | "declined" } (one whole group application)

const today = () => new Date().toISOString().slice(0, 10);
const byDate = (a, b) => (`${a.date} ${a.time}` < `${b.date} ${b.time}` ? -1 : 1);
const remove = (list, id) => { const i = list.findIndex((x) => x.id === id); if (i > -1) list.splice(i, 1); };

// ----- overview
export function getDivisionOverview({ division } = {}) {
  if (!USE_MOCK) return api("/division/overview");
  const members = memberDb.members.filter((m) => m.division === division);
  const projects = projectDb.projects.filter((p) => p.division === division);
  const sessions = [
    ...headDb.activities.map((a) => ({ ...a, kind: "Activity" })),
    ...headDb.training.map((t) => ({ ...t, kind: "Training" })),
  ].filter((s) => s.date >= today()).sort(byDate);
  return mockReply({
    stats: {
      members: members.length,
      pendingApplications: memberDb.requests.filter(
        (request) => request.division === division && String(request.status || "pending").toLowerCase() === "pending"
      ).length,
      activeProjects: projects.filter((p) => p.status !== "done").length,
      attendance: "82%",
    },
    attention: {
      applications: memberDb.requests.filter(
        (request) => request.division === division && String(request.status || "pending").toLowerCase() === "pending"
      ).length,
      teamsToReview: headDb.teams.filter((team) => team.status === "pending" && team.division === division).length,
      waitingForTeam: memberDb.members.filter((member) =>
        member.division === division &&
        teamDb.soloIds.some((id) => String(id) === String(member.id)) &&
        !member.teamId &&
        !["group", "team"].includes(String(member.registrationType ?? member.applyType ?? "individual").toLowerCase())
      ).length,
    },
    projects: projects.map((p) => ({ name: p.name, value: p.progress })),
    nextSessions: sessions.slice(0, 4),
  });
}

// ----- activities
export const getActivities = () => (USE_MOCK ? mockReply([...headDb.activities].sort(byDate)) : api("/division/activities"));
export async function createActivity(data) {
  if (!USE_MOCK) return api("/division/activities", { method: "POST", body: data });
  headDb.activities.push({ id: Date.now(), ...data });
  return mockReply({ ok: true }, 300);
}
export async function deleteActivity(id) {
  if (!USE_MOCK) return api(`/division/activities/${id}`, { method: "DELETE" });
  remove(headDb.activities, id);
  return mockReply({ ok: true }, 300);
}

// ----- training
export const getTraining = () => (USE_MOCK ? mockReply([...headDb.training].sort(byDate)) : api("/division/training"));
export async function createTraining(data) {
  if (!USE_MOCK) return api("/division/training", { method: "POST", body: data });
  headDb.training.push({ id: Date.now(), ...data });
  return mockReply({ ok: true }, 300);
}
export async function deleteTraining(id) {
  if (!USE_MOCK) return api(`/division/training/${id}`, { method: "DELETE" });
  remove(headDb.training, id);
  return mockReply({ ok: true }, 300);
}

// ----- learning materials and roadmap

// Get materials belonging to the logged-in head's division
export const getMaterials = (division) => {
  if (!USE_MOCK) {
    return api("/division/materials");
  }

  return mockReply(headDb.learning[division]?.materials ?? []);
};

// Add material to the logged-in head's division
export async function addMaterial(data, division) {
  if (!USE_MOCK) {
    return api("/division/materials", {
      method: "POST",
      body: data,
    });
  }

  headDb.learning[division].materials.unshift({
    id: Date.now(),
    ...data,
  });

  return mockReply({ ok: true }, 300);
}

// Delete material from the logged-in head's division
export async function deleteMaterial(id, division) {
  if (!USE_MOCK) {
    return api(`/division/materials/${id}`, {
      method: "DELETE",
    });
  }

  remove(headDb.learning[division].materials, id);

  return mockReply({ ok: true }, 300);
}

// Get roadmap belonging to a division
export const getRoadmap = (division) => {
  if (!USE_MOCK) {
    return api("/division/roadmap");
  }

  return mockReply(headDb.learning[division]?.roadmap ?? []);
};

// Add roadmap item
export async function addRoadmapItem(data, division) {
  if (!USE_MOCK) {
    return api("/division/roadmap", {
      method: "POST",
      body: data,
    });
  }

  headDb.learning[division].roadmap.push({
    id: Date.now(),
    ...data,
  });

  return mockReply({ ok: true }, 300);
};

// Delete roadmap item
export async function deleteRoadmapItem(id, division) {
  if (!USE_MOCK) {
    return api(`/division/roadmap/${id}`, {
      method: "DELETE",
    });
  }

  remove(headDb.learning[division].roadmap, id);

  return mockReply({ ok: true }, 300);
}

// ----- member progress and responsibilities
export function getMemberProgress({ division } = {}) {
  if (!USE_MOCK) return api("/division/progress");
  const sessions = [
    ...headDb.activities.map((item) => ({ ...item, kind: "Activity", sessionKey: `activity-${item.id}` })),
    ...headDb.training.map((item) => ({ ...item, kind: "Training", sessionKey: `training-${item.id}` })),
  ];
  const approvedTeams = [...headDb.teams, ...teamDb.placements].filter((team) => team.status === "approved");
  const rows = memberDb.members.filter((member) => member.division === division).map((member) => {
    const attendanceRecords = Object.entries(headDb.attendance).flatMap(([sessionKey, marks]) => {
      if (!Object.prototype.hasOwnProperty.call(marks ?? {}, member.id)) return [];
      const mark = marks[member.id];
      if (typeof mark !== "boolean") return [];
      const session = sessions.find((item) => item.sessionKey === sessionKey);
      return [{
        sessionKey,
        sessionName: session?.title ?? "Session",
        kind: session?.kind ?? "Session",
        date: session?.date ?? "",
        status: mark ? "present" : "absent",
      }];
    }).sort((a, b) => String(b.date).localeCompare(String(a.date)));
    const assignedProjects = Object.entries(headDb.assignments).flatMap(([projectId, memberIds]) => {
      if (!memberIds.some((id) => String(id) === String(member.id))) return [];
      const project = projectDb.projects.find((item) => String(item.id) === String(projectId));
      return project ? [{ id: project.id, name: project.name, status: project.status }] : [];
    });
    const team = approvedTeams.find((item) =>
      (item.members ?? []).some((person) => String(person.id) === String(member.id)) ||
      (item.memberIds ?? []).some((id) => String(id) === String(member.id))
    );

    return {
      memberId: member.id,
      attendance: { records: attendanceRecords },
      projects: assignedProjects,
      team: team ? {
        id: team.id,
        name: team.name,
        responsibility: team.responsibilities?.[member.id] ?? "",
      } : null,
      // Roadmaps are division-wide today. There are no member completion or assessment records.
      roadmap: { completionRecorded: false },
    };
  });
  return mockReply(rows);
}
export async function setResponsibility(memberId, responsibility, division) {
  if (!USE_MOCK) return api(`/division/responsibilities/${memberId}`, { method: "PUT", body: { responsibility } });
  const team = [...headDb.teams, ...teamDb.placements].find((item) =>
    item.status === "approved" && (!division || item.division === division) && (
      (item.members ?? []).some((member) => String(member.id) === String(memberId)) ||
      (item.memberIds ?? []).some((id) => String(id) === String(memberId))
    )
  );
  if (!team) throw new Error("A team responsibility can only be assigned to a member of a confirmed team.");
  team.responsibilities ??= {};
  team.responsibilities[memberId] = responsibility;
  team.history = [
    ...(team.history ?? []),
    { action: "responsibility-changed", date: today(), memberId, responsibility },
  ];
  return mockReply({ ok: true }, 250);
}

// ----- attendance (sessionKey like "activity-1" or "training-2")
export const getAttendance = (sessionKey) =>
  USE_MOCK ? mockReply(headDb.attendance[sessionKey] ?? {}) : api(`/division/attendance/${sessionKey}`);
export async function saveAttendance(sessionKey, marks) {
  if (!USE_MOCK) return api(`/division/attendance/${sessionKey}`, { method: "PUT", body: { marks } });
  headDb.attendance[sessionKey] = marks;
  return mockReply({ ok: true }, 300);
}

// ----- project members
export const getProjectMembers = (projectId) =>
  USE_MOCK ? mockReply(headDb.assignments[projectId] ?? []) : api(`/division/projects/${projectId}/members`);
export async function assignProjectMembers(projectId, memberIds) {
  if (!USE_MOCK) return api(`/division/projects/${projectId}/members`, { method: "PUT", body: { memberIds } });
  headDb.assignments[projectId] = memberIds;
  return mockReply({ ok: true }, 300);
}

// ----- reports to the Executive Committee
export const getDivisionReports = () => (USE_MOCK ? mockReply(headDb.reports) : api("/division/reports"));
export async function submitDivisionReport(data) {
  if (!USE_MOCK) return api("/division/reports", { method: "POST", body: data });
  headDb.reports.unshift({ id: Date.now(), period: data.period, date: today(), status: "Submitted" });
  return mockReply({ ok: true }, 400);
}

// ----- teams waiting for the head's review (group applications) and confirmed teams
export function getTeams({ division } = {}) {
  if (!USE_MOCK) return api("/division/teams");

  const groupTeams = headDb.teams.filter((team) => !division || team.division === division);
  const placedTeams = teamDb.placements
    .filter((team) => !division || team.division === division)
    .map((team) => ({
      ...team,
      members: team.memberIds
        .map((id) => memberDb.members.find((member) => String(member.id) === String(id)))
        .filter(Boolean)
        .map((member) => ({ ...member, responsibility: team.responsibilities?.[member.id] ?? "" })),
    }));

  const groups = groupTeams.map((team) => ({
    ...team,
    members: (team.members ?? []).map((member) => ({
      ...member,
      responsibility: team.responsibilities?.[member.id] ?? "",
    })),
  }));

  return mockReply([...groups, ...placedTeams]);
}

export async function decideTeam(id, decision, division) {
  if (!["approved", "declined"].includes(decision)) {
    throw new Error("Choose whether to approve or decline the whole group application.");
  }
  if (!USE_MOCK) return api(`/division/teams/${id}`, { method: "PATCH", body: { decision } });
  const team = headDb.teams.find((t) => t.id === id && (!division || t.division === division));
  if (!team) throw new Error("This team was already handled.");
  if (team.status !== "pending") throw new Error("This group application was already handled.");

  const decidedAt = today();
  if (decision === "approved") team.status = "approved";
  else team.status = "declined";
  if (decision === "approved") team.responsibilities ??= {};

  team.decidedAt = decidedAt;
  team.history = [
    ...(team.history ?? []),
    { action: decision, date: decidedAt },
  ];

  if (decision === "approved") {
    team.members.forEach((member) => {
      if (memberDb.members.some((existing) => String(existing.id) === String(member.id))) return;
      memberDb.members.push({
        ...member,
        division: team.division,
        registrationType: "group",
        applicationStatus: "approved",
        applicationId: team.applicationId ?? team.id,
        teamId: team.id,
        placementStatus: "assigned",
        joined: decidedAt,
      });
    });
  }
  return mockReply({ ok: true }, 400);
}
