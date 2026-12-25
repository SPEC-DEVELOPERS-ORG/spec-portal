import PageBanner from "../../components/common/PageBanner";
import Card from "../../components/Card";
import ConfirmButton from "../../components/common/ConfirmButton";
import EmptyState from "../../components/common/EmptyState";
import MaterialShareForm from "../../features/materials/MaterialShareForm";
import Tag from "../../components/common/Tag";
import useFetch from "../../hooks/useFetch";
import { addMentorMaterial, deleteMentorMaterial, getMentorMaterials } from "../../services/mentor";

const TYPES = ["Tutorial", "Article", "Course", "Documentation", "Video", "Other"].map((t) => ({ id: t, name: t }));
const FIELDS = [
  { name: "title", label: "Title", required: true },
  { name: "type", label: "Type", type: "select", options: TYPES },
  { name: "link", label: "Link to the resource", type: "url", required: true, placeholder: "https://" },
];

export default function MentorMaterials() {
  const materials = useFetch(getMentorMaterials);

  async function handleAdd(data) {
    await addMentorMaterial(data);
    materials.reload();
  }

  return (
    <>
      <PageBanner title="Learning Materials" subtitle="Share tutorials, documentation and references with your mentees." chips={[`${materials.data?.length ?? 0} shared`]} />

      <h2 className="section">Share a resource</h2>
      <MaterialShareForm
        fields={FIELDS}
        onAddLink={handleAdd}
        submitLabel="Share resource"
        successText="Resource shared with your mentees."
      />

      <h2 className="section">Shared resources</h2>
      {materials.loading && !materials.data && <p className="muted">Loading…</p>}
      {materials.error && <p className="error" role="alert">{materials.error}</p>}
      {materials.data && (
        <Card>
          {materials.data.length === 0 && <EmptyState title="Nothing shared yet" text="Add the first resource above." />}
          {materials.data.map((m) => (
            <div className="event-row" key={m.id}>
              <div style={{ flex: 1 }}>
                <a href={m.link} target="_blank" rel="noopener noreferrer"><b>{m.title}</b></a>
                <div><Tag>{m.type}</Tag></div>
              </div>
              <ConfirmButton label="Delete" confirmLabel="Confirm delete" onConfirm={async () => { await deleteMentorMaterial(m.id); materials.reload(); }} />
            </div>
          ))}
        </Card>
      )}
    </>
  );
}
