import { useState } from "react";
import Card from "../../components/Card";
import EmptyState from "../../components/common/EmptyState";
import ProgressBar from "../../components/common/ProgressBar";
import Tag from "../../components/common/Tag";
import { DIVISIONS, divisionName } from "../../config/divisions";
import { PROJECT_STATUS } from "../../config/projects";
import { validProjectUrl } from "../../utils/projectLinks";
import "./projects.css";

// onStatusChange(id, status) must return a promise. showDivision=false for a division lead.
export default function ProjectList({ projects, onStatusChange, showDivision = true }) {
  const [status, setStatus] = useState("all");
  const [division, setDivision] = useState("all");
  const [error, setError] = useState("");

  const shown = projects.filter((p) => (status === "all" || p.status === status) && (division === "all" || p.division === division));

  async function change(id, next) {
    setError("");
    try {
      await onStatusChange(id, next);
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <>
      <div className="toolbar">
        <select className="field" aria-label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="all">All statuses</option>
          {PROJECT_STATUS.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
        {showDivision && (
          <select className="field" aria-label="Filter by division" value={division} onChange={(e) => setDivision(e.target.value)}>
            <option value="all">All divisions</option>
            {DIVISIONS.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
        )}
      </div>
      {error && <p className="error" role="alert">{error}</p>}

      {shown.length === 0 ? (
        <Card><EmptyState title="No projects found" text="Try another filter or add a project." /></Card>
      ) : (
        <div className="list">
          {shown.map((p) => {
            const liveDemo = validProjectUrl(p.website);
            const skills = Array.isArray(p.skills) ? p.skills : [];
            return (
              <Card key={p.id}>
                <div className="row">
                  <div className="row-main project-list-copy">
                    <div><b>{p.name}</b> {showDivision && <Tag outline>{divisionName(p.division)}</Tag>}</div>
                    <div className="muted">{p.description}</div>
                    <div>{skills.length > 0 && <small className="muted">Needs: </small>}{skills.map((skill) => <Tag key={skill}>{skill}</Tag>)}</div>
                    {liveDemo ? <a className="btn primary sm project-live-demo" href={liveDemo} target="_blank" rel="noopener noreferrer">Live Demo</a> : p.status === "done" && <small className="muted">No valid live demo is available.</small>}
                  </div>
                  <div className="project-list-progress">
                    <ProgressBar value={p.progress} label={`${p.name} progress`} />
                    <select className="field" aria-label={`Status of ${p.name}`} value={p.status} onChange={(e) => change(p.id, e.target.value)}>
                      {PROJECT_STATUS.map((statusOption) => <option key={statusOption.id} value={statusOption.id}>{statusOption.name}</option>)}
                    </select>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </>
  );
}
