import PageBanner from "../../components/common/PageBanner";
import SectionTabs from "../../components/common/SectionTabs";
import ProjectForm from "../../features/projects/ProjectForm";
import ProjectList from "../../features/projects/ProjectList";
import ProjectAssign from "../../features/head/ProjectAssign";
import { useAuth } from "../../context/AuthContext";
import { divisionName } from "../../config/divisions";
import useFetch from "../../hooks/useFetch";
import { createProject, getProjects, updateProjectStatus } from "../../services/projects";
import { getMembers } from "../../services/members";
import { assignProjectMembers } from "../../services/division";

const TABS = [
  { label: "Project Progress", to: "/head/projects" },
  { label: "Create Project", to: "/head/projects/create" },
  { label: "Assign Members", to: "/head/projects/assign" },
];
const TITLES = { progress: "Project Progress", create: "Create Project", assign: "Assign Members" };

// tab: "progress" | "create" | "assign"
export default function Projects({ tab = "progress" }) {
  const { user } = useAuth();
  const division = user.division;
  const projects = useFetch(() => getProjects({ division }), [division]);
  const members = useFetch(() => getMembers({ division }), [division]);

  async function handleCreate(data) {
    await createProject(data);
    projects.reload();
  }
  async function handleStatus(id, status) {
    await updateProjectStatus(id, status);
    projects.reload();
  }

  return (
    <>
      <PageBanner title={TITLES[tab]} subtitle="Division projects, their teams and how far they are." chips={[`${projects.data?.length ?? 0} projects`]} />
      <SectionTabs tabs={TABS} />

      {projects.loading && !projects.data && <p className="muted">Loading…</p>}
      {projects.error && <p className="error" role="alert">{projects.error}</p>}

      {tab === "progress" && projects.data && <ProjectList projects={projects.data} onStatusChange={handleStatus} showDivision={false} />}
      {tab === "create" && <ProjectForm onCreate={handleCreate} divisions={[{ id: division, name: divisionName(division) }]} />}
      {tab === "assign" && projects.data && members.data && <ProjectAssign projects={projects.data} members={members.data} onSave={assignProjectMembers} />}
    </>
  );
}
