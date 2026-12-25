import Card from "../../components/Card";
import ConfirmButton from "../../components/common/ConfirmButton";
import EmptyState from "../../components/common/EmptyState";
import Tag from "../../components/common/Tag";
import { audienceName, typeName } from "../../config/events";
import { formatDate } from "../../utils/format";

const today = () => new Date().toISOString().slice(0, 10);

function Row({ e, onDelete }) {
  return (
    <div className="event-row">
      <div className="event-date">{formatDate(e.date)}</div>
      <div className="grow" style={{ flex: 1 }}>
        <b>{e.title}</b>
        <div className="muted">{e.place}</div>
        <Tag>{typeName(e.type)}</Tag><Tag outline>{audienceName(e.division)}</Tag>
      </div>
      {onDelete && <ConfirmButton label="Delete" confirmLabel="Confirm delete" onConfirm={() => onDelete(e.id)} />}
    </div>
  );
}

// onDelete is optional. Without it the list is read-only.
export default function EventList({ events, onDelete }) {
  const upcoming = events.filter((e) => e.date >= today());
  const past = events.filter((e) => e.date < today()).reverse();

  return (
    <>
      <Card>
        {upcoming.length ? upcoming.map((e) => <Row key={e.id} e={e} onDelete={onDelete} />) : <EmptyState title="No upcoming events" text="Add one above." />}
      </Card>
      {past.length > 0 && (
        <details className="details">
          <summary>Past events ({past.length})</summary>
          <Card>{past.map((e) => <Row key={e.id} e={e} onDelete={onDelete} />)}</Card>
        </details>
      )}
    </>
  );
}
