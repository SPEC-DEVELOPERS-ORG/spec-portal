import PageBanner from "../../components/common/PageBanner";
import Card from "../../components/Card";
import ConfirmButton from "../../components/common/ConfirmButton";
import EmptyState from "../../components/common/EmptyState";
import MaterialShareForm from "../../features/materials/MaterialShareForm";
import Tag from "../../components/common/Tag";
import useFetch from "../../hooks/useFetch";
import { addMaterial, deleteMaterial, getMaterials } from "../../services/division";
import { useAuth } from "../../context/AuthContext";

const TYPES = ["Course", "Book", "Video", "Article", "Slides", "Other"].map((t) => ({ id: t, name: t }));
const FIELDS = [
  { name: "title", label: "Title", required: true },
  { name: "type", label: "Type", type: "select", options: TYPES },
  { name: "link", label: "Link to the file or page", type: "url", required: true, placeholder: "https://" },
];

export default function Materials() {
  const { user } = useAuth();

  const division = user?.division;

  const materials = useFetch(
    () => getMaterials(division),
    [division]
  );

async function handleAdd(data) {
  await addMaterial(data, division);
  materials.reload();
}


  return (
    <>
      <PageBanner title="Learning Materials" subtitle="Share learning resources with your division." chips={[`${materials.data?.length ?? 0} shared`]} />

      <h2 className="section">Share a material</h2>
      <MaterialShareForm
        fields={FIELDS}
        onAddLink={handleAdd}
        submitLabel="Share material"
        successText="Material shared with your division."
      />

      <h2 className="section">Shared materials</h2>
      {materials.loading && !materials.data && <p className="muted">Loading…</p>}
      {materials.error && <p className="error" role="alert">{materials.error}</p>}
      {materials.data && (
        <Card>
          {materials.data.length === 0 && <EmptyState title="Nothing shared yet" text="Add the first material above." />}
          {materials.data.map((m) => (
            <div className="event-row" key={m.id}>
              <div style={{ flex: 1 }}>
                <a href={m.link} target="_blank" rel="noopener noreferrer"><b>{m.title}</b></a>
                <div><Tag>{m.type}</Tag></div>
              </div>
              <ConfirmButton label="Delete" confirmLabel="Confirm delete" onConfirm={async () => { await deleteMaterial(m.id, division); materials.reload(); }} />
            </div>
          ))}
        </Card>
      )}
    </>
  );
}
