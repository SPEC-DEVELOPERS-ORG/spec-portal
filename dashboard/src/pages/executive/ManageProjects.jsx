import PageBanner from "../../components/common/PageBanner";
import ProjectForm from "../../features/projects/ProjectForm";
import ProjectList from "../../features/projects/ProjectList";
import useFetch from "../../hooks/useFetch";
import { createProject, getProjects, updateProjectStatus } from "../../services/projects";

export default function ManageProjects() {
  const projects = useFetch(getProjects);

  async function handleCreate(data) {
    await createProject(data);
    projects.reload();
  }

  async function handleStatus(id, status) {
    await updateProjectStatus(id, status);
    projects.reload();
  }

  const count = (s) => projects.data?.filter((p) => p.status === s).length ?? 0;

  return (
    <>
      <PageBanner
        title="Manage Projects"
        subtitle="Review the club project register, project progress, and member assignments."
        chips={[`${count("open")} looking for team`, `${count("going")} in progress`, `${count("done")} finished`]}
      />

      <h2 className="section">Projects</h2>
      {projects.loading && !projects.data && <p className="muted">Loading…</p>}
      {projects.error && <p className="error" role="alert">{projects.error}</p>}
      {projects.data && <ProjectList projects={projects.data} onStatusChange={handleStatus} />}

      <h2 className="section">Add a project</h2>
      <ProjectForm onCreate={handleCreate} />
    </>
  );
}
