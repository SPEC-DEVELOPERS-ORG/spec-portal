import { useState } from "react";
import { Link } from "react-router-dom";
import PageBanner from "../../components/common/PageBanner";
import Card from "../../components/Card";
import Button from "../../components/common/Button";
import ConfirmButton from "../../components/common/ConfirmButton";
import Field from "../../components/common/Field";
import EmptyState from "../../components/common/EmptyState";
import useFetch from "../../hooks/useFetch";
import { useAuth } from "../../context/AuthContext";
import { DIVISIONS, divisionName } from "../../config/divisions";
import {
  addRoadmapItem,
  deleteRoadmapItem,
  getMaterials,
  getRoadmap,
} from "../../services/division";
import "./roadmap.css";

const LEVELS = ["Beginner", "Intermediate", "Advanced"].map((level) => ({
  id: level,
  name: level,
}));

const EMPTY_FORM = {
  title: "",
  description: "",
  learningObjectives: "",
  expectedOutcomes: "",
  estimatedDuration: "",
  prerequisites: "",
  level: "Beginner",
  order: "",
  resourceIds: [],
};

const splitLines = (value) => value.split("\n").map((line) => line.trim()).filter(Boolean);
const asList = (value) => Array.isArray(value) ? value : typeof value === "string" ? splitLines(value) : [];
const stageObjectives = (stage) => asList(stage.learningObjectives ?? stage.objectives);
const stageOutcomes = (stage) => asList(stage.expectedOutcomes ?? stage.expectedOutcome);
const stagePrerequisites = (stage) => asList(stage.prerequisites);

export default function Roadmap() {
  const { user } = useAuth();
  const division = DIVISIONS.find((item) => item.id === user?.division);
  const divisionId = division?.id;

  const roadmap = useFetch(
    () => divisionId ? getRoadmap(divisionId) : Promise.resolve([]),
    [divisionId]
  );
  const materials = useFetch(
    () => divisionId ? getMaterials(divisionId) : Promise.resolve([]),
    [divisionId]
  );

  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [actionError, setActionError] = useState("");
  const [actionMessage, setActionMessage] = useState("");
  const stages = roadmap.data ?? [];
  const nextOrder = stages.reduce((max, stage) => Math.max(max, Number(stage.order) || 0), 0) + 1;
  const materialById = new Map((materials.data ?? []).map((material) => [String(material.id), material]));

  function setField(name, value) {
    setActionError("");
    setActionMessage("");
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleAdd(event) {
    event.preventDefault();
    setActionError("");
    setActionMessage("");

    if (!divisionId) {
      setActionError("Your account does not have a configured division.");
      return;
    }

    const learningObjectives = splitLines(form.learningObjectives);
    if (learningObjectives.length === 0) {
      setActionError("Add at least one learning objective.");
      return;
    }

    const order = Number(form.order || nextOrder);
    if (!Number.isInteger(order) || order < 1) {
      setActionError("Enter a whole-number stage sequence starting at 1.");
      return;
    }
    if (stages.some((stage) => Number(stage.order) === order)) {
      setActionError("Another stage already uses that sequence. Choose a different number.");
      return;
    }

    setSaving(true);
    try {
      await addRoadmapItem(
        {
          title: form.title.trim(),
          description: form.description.trim(),
          learningObjectives,
          expectedOutcomes: splitLines(form.expectedOutcomes),
          estimatedDuration: form.estimatedDuration.trim(),
          prerequisites: splitLines(form.prerequisites),
          ...(divisionId === "cp" ? { level: form.level } : {}),
          order,
          resourceIds: form.resourceIds
            .map((id) => materialById.get(id)?.id)
            .filter((id) => id !== undefined),
        },
        divisionId
      );

      setForm(EMPTY_FORM);
      setActionMessage("Learning stage added.");
      roadmap.reload();
    } catch (error) {
      setActionError(error.message || "Could not add this learning stage.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    setActionError("");
    setActionMessage("");
    setDeleting(id);
    try {
      await deleteRoadmapItem(id, divisionId);
      setActionMessage("Learning stage deleted.");
      roadmap.reload();
    } catch (error) {
      setActionError(error.message || "Could not delete this learning stage.");
    } finally {
      setDeleting(null);
    }
  }

  return (
    <>
      <PageBanner
        title="Learning Roadmap"
        subtitle={division
          ? `Manage the ${division.name} learning journey. Stages are division-specific and ordered.`
          : "A configured division is required to manage a learning roadmap."}
        chips={[division?.name ?? "Division unavailable", `${stages.length} learning stages`]}
      />

      {!division && <p className="error" role="alert">Your account does not have a configured division, so no roadmap can be shown.</p>}

      {division && (
        <>
          <h2 className="section">Add a {divisionName(divisionId)} stage</h2>
          {actionError && <p className="error" role="alert">{actionError}</p>}
          {actionMessage && <p className="roadmap-success" role="status">{actionMessage}</p>}

          <Card>
            <form onSubmit={handleAdd} className="roadmap-form">
              <Field label="Stage title">
                <input
                  required
                  value={form.title}
                  placeholder="Name this learning stage"
                  onChange={(event) => setField("title", event.target.value)}
                />
              </Field>

              <Field label="Description">
                <textarea
                  required
                  value={form.description}
                  placeholder="Describe the focus of this stage."
                  onChange={(event) => setField("description", event.target.value)}
                />
              </Field>

              <Field label="Learning objectives (one per line)">
                <textarea
                  required
                  value={form.learningObjectives}
                  placeholder="What should members learn?"
                  onChange={(event) => setField("learningObjectives", event.target.value)}
                />
              </Field>

              <Field label="Expected outcomes (one per line)">
                <textarea
                  value={form.expectedOutcomes}
                  placeholder="What should members be able to demonstrate?"
                  onChange={(event) => setField("expectedOutcomes", event.target.value)}
                />
              </Field>

              <Field label="Estimated duration">
                <input
                  value={form.estimatedDuration}
                  placeholder="Optional"
                  onChange={(event) => setField("estimatedDuration", event.target.value)}
                />
              </Field>

              <Field label="Prerequisites (one per line)">
                <textarea
                  value={form.prerequisites}
                  placeholder="Optional"
                  onChange={(event) => setField("prerequisites", event.target.value)}
                />
              </Field>

              {divisionId === "cp" && (
                <Field label="Difficulty level">
                  <select value={form.level} onChange={(event) => setField("level", event.target.value)}>
                    {LEVELS.map((level) => <option key={level.id} value={level.id}>{level.name}</option>)}
                  </select>
                </Field>
              )}

              <Field label="Sequence">
                <input
                  type="number"
                  min="1"
                  required
                  value={form.order || String(nextOrder)}
                  onChange={(event) => setField("order", event.target.value)}
                />
              </Field>

              <Field label="Existing learning materials">
                <select
                  multiple
                  value={form.resourceIds}
                  onChange={(event) => setField("resourceIds", [...event.target.selectedOptions].map((option) => option.value))}
                  aria-describedby="roadmap-material-help"
                >
                  {(materials.data ?? []).map((material) => (
                    <option key={material.id} value={String(material.id)}>
                      {material.title}
                    </option>
                  ))}
                </select>
              </Field>
              <p id="roadmap-material-help" className="muted roadmap-material-help">
                Select existing resources. Manage the division's resource records in <Link to="/head/materials">Learning Materials</Link>.
              </p>

              {materials.error && <p className="error roadmap-material-help" role="alert">Could not load learning materials: {materials.error}</p>}

              <div className="roadmap-form-actions">
                <Button type="submit" disabled={saving || roadmap.loading}>
                  {saving ? "Adding stage..." : "Add learning stage"}
                </Button>
              </div>
            </form>
          </Card>

          <h2 className="section">{division.name} roadmap</h2>
          {roadmap.loading && <p className="muted">Loading roadmap...</p>}
          {roadmap.error && <p className="error" role="alert">{roadmap.error}</p>}

          {roadmap.data && (
            <div className="roadmap-list">
              {stages.length === 0 ? (
                <EmptyState
                  title="No learning stages yet"
                  text={`Add the first stage to the ${division.name} learning roadmap.`}
                />
              ) : (
                [...stages]
                  .sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0))
                  .map((stage, index) => {
                    const resources = (stage.resourceIds ?? [])
                      .map((id) => materialById.get(String(id)))
                      .filter(Boolean);
                    const objectives = stageObjectives(stage);
                    const outcomes = stageOutcomes(stage);
                    const prerequisites = stagePrerequisites(stage);

                    return (
                      <Card key={stage.id} className="roadmap-item">
                        <div className="roadmap-number" aria-label={`Stage ${stage.order || index + 1}`}>
                          {stage.order || index + 1}
                        </div>
                        <div className="roadmap-content">
                          <h3>{stage.title}</h3>
                          <p>{stage.description}</p>
                          {stage.level && <span className="roadmap-level">{stage.level}</span>}

                          {objectives.length > 0 && (
                            <section className="roadmap-detail">
                              <h4>Learning objectives</h4>
                              <ul>{objectives.map((objective, objectiveIndex) => <li key={`${objectiveIndex}-${objective}`}>{objective}</li>)}</ul>
                            </section>
                          )}

                          {outcomes.length > 0 && (
                            <section className="roadmap-detail">
                              <h4>Expected outcomes</h4>
                              <ul>{outcomes.map((outcome, outcomeIndex) => <li key={`${outcomeIndex}-${outcome}`}>{outcome}</li>)}</ul>
                            </section>
                          )}

                          {stage.estimatedDuration && <p className="roadmap-meta"><b>Estimated duration:</b> {stage.estimatedDuration}</p>}
                          {prerequisites.length > 0 && <p className="roadmap-meta"><b>Prerequisites:</b> {prerequisites.join(", ")}</p>}
                          {resources.length > 0 && (
                            <div className="roadmap-detail">
                              <h4>Learning materials</h4>
                              <ul>
                                {resources.map((resource) => (
                                  <li key={resource.id}>
                                    <a href={resource.link} target="_blank" rel="noopener noreferrer">{resource.title}</a>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                        <ConfirmButton
                          label="Delete stage"
                          confirmLabel="Confirm delete"
                          disabled={deleting === stage.id}
                          onConfirm={() => handleDelete(stage.id)}
                        />
                      </Card>
                    );
                  })
              )}
            </div>
          )}
        </>
      )}
    </>
  );
}
