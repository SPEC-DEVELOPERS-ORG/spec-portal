import { api, mockReply, USE_MOCK } from "./api";
import { projectDb } from "./mock/projects";

// Expected backend routes:
//   GET   /projects        -> [{ id, name, description, division, status: "open"|"going"|"done", progress, skills[], website }]
//   POST  /projects        body { name, description, division, status, skills[], website }
//   PATCH /projects/:id    body { status }
// An executive gets all projects. A division lead gets only their division (from the token).

export const getProjects = ({ division } = {}) =>
  USE_MOCK
    ? mockReply(projectDb.projects.filter((p) => !division || p.division === division))
    : api("/projects");

export async function createProject(data) {
  if (!USE_MOCK) return api("/projects", { method: "POST", body: data });
  projectDb.projects.unshift({ id: Date.now(), progress: data.status === "done" ? 100 : 0, ...data });
  return mockReply({ ok: true }, 300);
}

export async function updateProjectStatus(id, status) {
  if (!USE_MOCK) return api(`/projects/${id}`, { method: "PATCH", body: { status } });
  const p = projectDb.projects.find((x) => x.id === id);
  if (!p) throw new Error("Project not found.");
  p.status = status;
  if (status === "done") p.progress = 100;
  return mockReply({ ok: true }, 300);
}
