import { api, mockReply, USE_MOCK } from "./api";
import { mentorDb } from "./mock/mentor";
import { headDb } from "./mock/head";
import { teamDb } from "./mock/teams";
import { memberDb } from "./mock/members";

// Everything the Mentor pages need. The backend must return ONLY the logged-in mentor's assigned
// mentees, projects and submissions (from the token), and check it again on every write.
// Reject resources outside that assignment with 403; never trust a client-supplied mentor or division as scope.
// Audit submission reviews, recommendations, escalations, report submissions, and session outcomes on the server.
//
//   GET  /mentor/overview
//   GET  /mentor/mentees                       -> assigned mentees, including plan, readiness and escalation records
//   GET/POST /mentor/sessions                  { menteeId | "all", date, time, place, agenda }
//   PATCH /mentor/sessions/:id                 { status: "completed", outcome, followUps: [text] } or { status: "cancelled" }
//   PATCH /mentor/sessions/:id/follow-ups/:fid { done }
//   GET  /mentor/projects                      -> [{ id, name, description, division, members[], progress, milestones[], feedback[] }]
//   PATCH /mentor/projects/:id/milestones/:mid { done }          POST /mentor/projects/:id/feedback { text }
//   GET  /mentor/submissions?status=pending|reviewed             PATCH /mentor/submissions/:id { decision: "approved"|"changes", feedback }
//   GET/POST /mentor/feedback                  { menteeId, area, feedback, improvements }; GET returns direct, review and per-member project feedback history
//   PUT /mentor/mentees/:id/goal               { goal }
//   POST /mentor/mentees/:id/plan              { text }
//   PATCH /mentor/mentees/:id/plan/:stepId     { done }
//   POST /mentor/mentees/:id/recommend         { note }
//   POST /mentor/mentees/:id/escalate          { reason }
//   GET/POST /mentor/training                  { title, date, time, place, topic }
//   GET/POST/DELETE /mentor/materials          { title, type, link }
//   GET/POST /mentor/reports                   { period, menteeSummary, sessionsHeld, challenges, support }  (goes to the Division Head)

const today = () => new Date().toISOString().slice(0, 10);
const byDate = (a, b) => (`${a.date} ${a.time}` < `${b.date} ${b.time}` ? -1 : 1);
const validPercent = (value) => typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= 100;
const requireText = (value, label) => {
  const text = String(value ?? "").trim();
  if (!text) throw new Error(`${label} is required.`);
  return text;
};
const assignedMentee = (id) => mentorDb.mentees.find((mentee) => String(mentee.id) === String(id));

export function getMentorOverview() {
  if (!USE_MOCK) return api("/mentor/overview");
  const upcoming = mentorDb.sessions.filter((s) => s.status === "scheduled").sort(byDate);
  return mockReply({
    stats: {
      mentees: mentorDb.mentees.length,
      projects: mentorDb.projects.length,
      upcomingSessions: upcoming.length,
      pendingReviews: mentorDb.submissions.filter((s) => s.status === "pending").length,
    },
    attention: {
      reviews: mentorDb.submissions.filter((s) => s.status === "pending").length,
      followUps: mentorDb.sessions.flatMap((s) => s.followUps).filter((f) => !f.done).length,
      needSupport: mentorDb.mentees.filter((mentee) => validPercent(mentee.progress) && mentee.progress < 50).map((mentee) => mentee.name),
    },
    nextSessions: upcoming.slice(0, 4),
  });
}

// ----- mentees
export const getMentees = () => {

  if (!USE_MOCK) return api("/mentor/mentees");

  // Keep all your existing code below...

  const teams = [
    ...headDb.teams,
    ...teamDb.placements.map((team) => ({
      ...team,
      members: team.memberIds
        .map((id) => memberDb.members.find((member) => String(member.id) === String(id)))
        .filter(Boolean),
    })),
  ];

  return mockReply(mentorDb.mentees.map((mentee) => {
    const team = teams.find((item) => (item.members ?? []).some((member) => String(member.id) === String(mentee.id)));
    return {
      ...mentee,
      team: team ? {
        id: team.id,
        name: team.name,
        description: team.description ?? "",
        source: team.source,
        members: team.members ?? [],
      } : null,
      teamResponsibility: team ? team.responsibilities?.[mentee.id] ?? mentee.teamResponsibility ?? "" : "",
    };
  }));
};

export async function updateMenteeGoal(menteeId, goal) {
  const value = requireText(goal, "Goal");
  if (!USE_MOCK) return api(`/mentor/mentees/${menteeId}/goal`, { method: "PUT", body: { goal: value } });
  const mentee = assignedMentee(menteeId);
  if (!mentee) throw new Error("This mentee is not assigned to you.");
  mentee.goals = value;
  return mockReply({ ok: true }, 250);
}

export async function addMenteePlanStep(menteeId, text) {
  const value = requireText(text, "Learning step");
  if (!USE_MOCK) return api(`/mentor/mentees/${menteeId}/plan`, { method: "POST", body: { text: value } });
  const mentee = assignedMentee(menteeId);
  if (!mentee) throw new Error("This mentee is not assigned to you.");
  mentee.plan ??= [];
  const step = { id: Date.now(), text: value, done: false };
  mentee.plan.push(step);
  return mockReply({ ok: true, step }, 250);
}

export async function setMenteePlanStep(menteeId, stepId, done) {
  if (typeof done !== "boolean") throw new Error("Choose whether the learning step is complete.");
  if (!USE_MOCK) return api(`/mentor/mentees/${menteeId}/plan/${stepId}`, { method: "PATCH", body: { done } });
  const mentee = assignedMentee(menteeId);
  const step = mentee?.plan?.find((item) => String(item.id) === String(stepId));
  if (!mentee || !step) throw new Error("The learning step was not found for this mentee.");
  step.done = done;
  return mockReply({ ok: true }, 200);
}

export async function recommendMenteeForTeam(menteeId, note) {
  const value = requireText(note, "Recommendation note");
  if (!USE_MOCK) return api(`/mentor/mentees/${menteeId}/recommend`, { method: "POST", body: { note: value } });
  const mentee = assignedMentee(menteeId);
  if (!mentee) throw new Error("This mentee is not assigned to you.");
  if (mentee.readiness) throw new Error("A team recommendation has already been sent for this mentee.");
  mentee.readiness = { date: today(), note: value };
  return mockReply({ ok: true, ...mentee.readiness }, 300);
}

export async function escalateMentee(menteeId, reason) {
  const value = requireText(reason, "Escalation reason");
  if (!USE_MOCK) return api(`/mentor/mentees/${menteeId}/escalate`, { method: "POST", body: { reason: value } });
  const mentee = assignedMentee(menteeId);
  if (!mentee) throw new Error("This mentee is not assigned to you.");
  if (mentee.escalated) throw new Error("This mentee has already been escalated.");
  mentee.escalated = { date: today(), reason: value };
  return mockReply({ ok: true, ...mentee.escalated }, 300);
}

// ----- sessions
export const getSessions = () => (USE_MOCK ? mockReply([...mentorDb.sessions].sort(byDate)) : api("/mentor/sessions"));

export async function scheduleSession(data) {
  requireText(data.date, "Date");
  requireText(data.time, "Time");
  requireText(data.place, "Place or meeting link");
  if (data.menteeId === undefined || data.menteeId === null || data.menteeId === "") throw new Error("Choose a mentee or a group session.");
  if (!USE_MOCK) return api("/mentor/sessions", { method: "POST", body: data });
  const mentee = data.menteeId === "all" ? null : assignedMentee(data.menteeId);
  if (data.menteeId !== "all" && !mentee) throw new Error("Choose one of your assigned mentees or a group session.");
  const session = {
    id: Date.now(), menteeId: mentee ? mentee.id : "all", menteeName: mentee ? mentee.name : "All mentees (group session)",
    date: data.date, time: data.time, place: data.place, agenda: data.agenda, status: "scheduled", outcome: "", followUps: [],
  };
  mentorDb.sessions.push(session);
  return mockReply({ ok: true, session }, 300);
}

export async function completeSession(id, { outcome, followUps }) {
  const result = requireText(outcome, "Outcome");
  if (!USE_MOCK) return api(`/mentor/sessions/${id}`, { method: "PATCH", body: { status: "completed", outcome, followUps } });
  const s = mentorDb.sessions.find((x) => x.id === id);
  if (!s) throw new Error("Session not found.");
  s.status = "completed";
  s.outcome = result;
  s.followUps = (followUps ?? []).map((text, i) => ({ id: Date.now() + i, text: String(text).trim(), done: false })).filter((item) => item.text);
  return mockReply({ ok: true }, 350);
}

export async function cancelSession(id) {
  if (!USE_MOCK) return api(`/mentor/sessions/${id}`, { method: "PATCH", body: { status: "cancelled" } });
  const s = mentorDb.sessions.find((x) => x.id === id);
  if (!s) throw new Error("Session not found.");
  s.status = "cancelled";
  return mockReply({ ok: true }, 300);
}

export async function toggleFollowUp(sessionId, followUpId, done) {
  if (typeof done !== "boolean") throw new Error("Choose whether the follow-up is complete.");
  if (!USE_MOCK) return api(`/mentor/sessions/${sessionId}/follow-ups/${followUpId}`, { method: "PATCH", body: { done } });
  const f = mentorDb.sessions.find((s) => s.id === sessionId)?.followUps.find((x) => x.id === followUpId);
  if (!f) throw new Error("Follow-up action not found.");
  f.done = done;
  return mockReply({ ok: true }, 200);
}

// ----- projects
export const getMentorProjects = () => (USE_MOCK ? mockReply(mentorDb.projects) : api("/mentor/projects"));

export async function setMilestone(projectId, milestoneId, done) {
  if (typeof done !== "boolean") throw new Error("Choose whether the milestone is complete.");
  if (!USE_MOCK) return api(`/mentor/projects/${projectId}/milestones/${milestoneId}`, { method: "PATCH", body: { done } });
  const p = mentorDb.projects.find((x) => x.id === projectId);
  const ms = p?.milestones.find((x) => x.id === milestoneId);
  if (!ms) throw new Error("Milestone not found.");
  ms.done = done;
  p.progress = p.milestones.length ? Math.round((p.milestones.filter((x) => x.done).length / p.milestones.length) * 100) : 0;
  return mockReply({ ok: true }, 250);
}

export async function addProjectFeedback(projectId, text) {
  const value = requireText(text, "Project feedback");
  if (!USE_MOCK) return api(`/mentor/projects/${projectId}/feedback`, { method: "POST", body: { text } });
  const project = mentorDb.projects.find((item) => String(item.id) === String(projectId));
  if (!project) throw new Error("Project not found.");
  project.feedback.unshift({ id: Date.now(), text: value, date: today() });
  return mockReply({ ok: true }, 300);
}

// ----- submissions
export const getSubmissions = (status) =>
  USE_MOCK ? mockReply(mentorDb.submissions.filter((s) => s.status === status)) : api(`/mentor/submissions?status=${status}`);

export async function reviewSubmission(id, { decision, feedback }) {
  if (!["approved", "changes"].includes(decision)) throw new Error("Choose a valid review decision.");
  const reviewText = requireText(feedback, "Review feedback");
  if (!USE_MOCK) return api(`/mentor/submissions/${id}`, { method: "PATCH", body: { decision, feedback } });
  const s = mentorDb.submissions.find((x) => x.id === id);
  if (!s || s.status !== "pending") throw new Error("This submission was already reviewed.");
  s.status = "reviewed";
  s.reviewedAt = today();
  s.decision = decision;
  s.feedback = reviewText;
  return mockReply({ ok: true }, 350);
}

// ----- feedback. The timeline combines direct notes, submission reviews, and project notes per member.
export const getFeedback = () => {
  if (!USE_MOCK) return api("/mentor/feedback");
  const direct = mentorDb.feedback.map((item) => ({ ...item, source: "direct" }));
  const reviews = mentorDb.submissions
    .filter((item) => item.status === "reviewed" && item.feedback)
    .map((item) => ({
      id: `review-${item.id}`,
      menteeId: item.menteeId,
      menteeName: item.menteeName,
      area: "Review",
      feedback: item.feedback,
      improvements: "",
      date: item.reviewedAt ?? item.date,
      source: "review",
      title: item.title,
    }));
  const projectNotes = mentorDb.projects.flatMap((project) => project.feedback.flatMap((item) =>
    project.members.map((member) => ({
      id: `project-${project.id}-${item.id}-${member.id}`,
      menteeId: member.id,
      menteeName: member.name,
      area: "Project",
      feedback: item.text,
      improvements: "",
      date: item.date,
      source: "project",
      title: project.name,
    }))
  ));
  return mockReply([...direct, ...reviews, ...projectNotes].sort((a, b) => String(b.date).localeCompare(String(a.date))));
};

export async function giveFeedback(data) {
  const area = requireText(data.area, "Feedback area");
  const value = requireText(data.feedback, "Feedback");
  if (!USE_MOCK) return api("/mentor/feedback", { method: "POST", body: data });
  const mentee = assignedMentee(data.menteeId);
  if (!mentee) throw new Error("Choose one of your mentees.");
  mentorDb.feedback.unshift({ id: Date.now(), menteeId: mentee.id, menteeName: mentee.name, area, feedback: value, improvements: data.improvements?.trim() ?? "", date: today() });
  return mockReply({ ok: true }, 300);
}

// ----- training, materials, reports
export const getMentorTraining = () => (USE_MOCK ? mockReply([...mentorDb.training].sort(byDate).reverse()) : api("/mentor/training"));
export async function createMentorTraining(data) {
  requireText(data.title, "Title");
  requireText(data.date, "Date");
  requireText(data.time, "Time");
  requireText(data.place, "Place");
  if (!USE_MOCK) return api("/mentor/training", { method: "POST", body: data });
  mentorDb.training.push({ id: Date.now(), attendees: 0, ...data });
  return mockReply({ ok: true }, 300);
}

export const getMentorMaterials = () => (USE_MOCK ? mockReply(mentorDb.materials) : api("/mentor/materials"));
export async function addMentorMaterial(data) {
  requireText(data.title, "Title");
  requireText(data.type, "Type");
  let url;
  try { url = new URL(data.link); } catch { throw new Error("Enter a valid resource URL."); }
  if (!["http:", "https:"].includes(url.protocol)) throw new Error("Use an HTTP or HTTPS resource URL.");
  if (!USE_MOCK) return api("/mentor/materials", { method: "POST", body: data });
  mentorDb.materials.unshift({ id: Date.now(), ...data, link: url.href });
  return mockReply({ ok: true }, 300);
}
export async function deleteMentorMaterial(id) {
  if (!USE_MOCK) return api(`/mentor/materials/${id}`, { method: "DELETE" });
  mentorDb.materials = mentorDb.materials.filter((m) => m.id !== id);
  return mockReply({ ok: true }, 300);
}

export const getMentorReports = () => (USE_MOCK ? mockReply(mentorDb.reports) : api("/mentor/reports"));
export async function submitMentorReport(data) {
  requireText(data.period, "Period");
  requireText(data.menteeSummary, "Mentee progress summary");
  if (!USE_MOCK) return api("/mentor/reports", { method: "POST", body: data });
  mentorDb.reports.unshift({ id: Date.now(), period: data.period, date: today(), status: "Submitted" });
  return mockReply({ ok: true }, 400);
}
