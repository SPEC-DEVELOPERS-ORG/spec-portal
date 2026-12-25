import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import React from "react";
import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { createServer } from "vite";

let server;
let App;
let AuthProvider;
let ThemeProvider;
let mentor;
let mentorDb;

const storage = new Map();
globalThis.localStorage = {
  getItem: (key) => storage.get(key) ?? null,
  setItem: (key, value) => storage.set(key, String(value)),
  removeItem: (key) => storage.delete(key),
};
globalThis.window = { matchMedia: () => ({ matches: false }) };

before(async () => {
  process.env.VITE_USE_MOCK = "true";
  process.env.VITE_API_URL = "http://unused";
  server = await createServer({ server: { middlewareMode: true } });
  ({ default: App } = await server.ssrLoadModule("/src/App.jsx"));
  ({ AuthProvider } = await server.ssrLoadModule("/src/context/AuthContext.jsx"));
  ({ ThemeProvider } = await server.ssrLoadModule("/src/context/ThemeContext.jsx"));
  mentor = await server.ssrLoadModule("/src/services/mentor.js");
  ({ mentorDb } = await server.ssrLoadModule("/src/services/mock/mentor.js"));
});

after(async () => {
  await server?.close();
});

function renderRoute(path, role = "mentor") {
  storage.set("spec_dashboard_session", JSON.stringify({
    token: "test-token",
    user: { id: 3, name: "Samuel T.", role, ...(role === "division_head" ? { division: "dev" } : {}) },
  }));
  return renderToString(
    React.createElement(MemoryRouter, { initialEntries: [path] },
      React.createElement(ThemeProvider, null,
        React.createElement(AuthProvider, null, React.createElement(App))
      )
    )
  );
}

const routeCases = [
  ["/mentor/overview", "Mentor Overview"],
  ["/mentor/mentees", "Assigned Mentees"],
  ["/mentor/profiles", "Mentee Profiles"],
  ["/mentor/mentee-progress", "Mentee Progress"],
  ["/mentor/sessions/schedule", "Schedule Session"],
  ["/mentor/sessions", "Upcoming Sessions"],
  ["/mentor/sessions/history", "Session History"],
  ["/mentor/projects", "View Projects"],
  ["/mentor/projects/progress", "Project Progress"],
  ["/mentor/projects/feedback", "Project Feedback"],
  ["/mentor/reviews", "Pending Reviews"],
  ["/mentor/reviews/done", "Reviewed Submissions"],
  ["/mentor/feedback", "Give Feedback"],
  ["/mentor/training/create", "Create Training"],
  ["/mentor/training", "Training History"],
  ["/mentor/materials", "Learning Materials"],
  ["/mentor/reports", "Mentorship Reports"],
];

for (const [path, title] of routeCases) {
  test(`renders ${path}`, () => {
    assert.match(renderRoute(path), new RegExp(title));
  });
}

test("another staff role cannot render a mentor page", () => {
  const html = renderRoute("/mentor/overview", "executive");
  assert.doesNotMatch(html, /<h1>Mentor Overview<\/h1>/);
});

test("mentor plan, session, milestone, review, recommendation and escalation flows validate and save", async () => {
  const snapshot = structuredClone(mentorDb);
  try {
    await assert.rejects(mentor.scheduleSession({ menteeId: 13, date: "2027-02-01", time: "", place: "Room 1" }), /Time is required/);
    const scheduled = await mentor.scheduleSession({ menteeId: 13, date: "2027-02-01", time: "15:00", place: "Room 1", agenda: "Check in" });
    assert.equal(scheduled.session.status, "scheduled");
    await assert.rejects(mentor.completeSession(scheduled.session.id, { outcome: "", followUps: [] }), /Outcome is required/);
    await mentor.completeSession(scheduled.session.id, { outcome: "Set next steps", followUps: ["Share notes"] });
    const followUp = mentorDb.sessions.find((item) => item.id === scheduled.session.id).followUps[0];
    await mentor.toggleFollowUp(scheduled.session.id, followUp.id, true);
    assert.equal(mentorDb.sessions.find((item) => item.id === scheduled.session.id).followUps[0].done, true);

    const oldMilestone = mentorDb.projects[0].milestones[0].done;
    await mentor.setMilestone(mentorDb.projects[0].id, mentorDb.projects[0].milestones[0].id, !oldMilestone);
    assert.equal(mentorDb.projects[0].milestones[0].done, !oldMilestone);

    await assert.rejects(mentor.reviewSubmission(1, { decision: "approved", feedback: " " }), /Review feedback is required/);
    assert.equal(mentorDb.submissions.find((item) => item.id === 1).status, "pending");
    await mentor.reviewSubmission(1, { decision: "approved", feedback: "Clear explanation." });
    assert.equal((await mentor.getSubmissions("reviewed")).some((item) => item.id === 1), true);

    await assert.rejects(mentor.updateMenteeGoal(13, ""), /Goal is required/);
    await mentor.updateMenteeGoal(13, "Build a portfolio");
    const stepResult = await mentor.addMenteePlanStep(13, "Publish a project");
    await mentor.setMenteePlanStep(13, stepResult.step.id, true);
    assert.equal(mentorDb.mentees.find((item) => item.id === 13).plan[0].done, true);
    await assert.rejects(mentor.recommendMenteeForTeam(13, ""), /Recommendation note is required/);
    await mentor.recommendMenteeForTeam(13, "Ready for a supervised team project");
    await assert.rejects(mentor.escalateMentee(13, ""), /Escalation reason is required/);
    await mentor.escalateMentee(13, "Needs a scheduling adjustment");
    const mentee = (await mentor.getMentees()).find((item) => item.id === 13);
    assert.ok(mentee.readiness.date);
    assert.ok(mentee.escalated.date);
  } finally {
    for (const key of Object.keys(snapshot)) mentorDb[key] = structuredClone(snapshot[key]);
  }
});

test("feedback history includes direct, review, and one project note per team member", async () => {
  const history = await mentor.getFeedback();
  assert.ok(history.some((item) => item.area === "Design" && item.source === "direct"));
  assert.ok(history.some((item) => item.area === "Review" && item.source === "review"));
  const projectNotes = history.filter((item) => item.area === "Project" && item.title === "Campus Bus Tracker");
  assert.equal(projectNotes.length, 2);
});
