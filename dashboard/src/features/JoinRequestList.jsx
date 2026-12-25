import { useState } from "react";
import Avatar from "../../components/Avatar";
import Button from "../../components/common/Button";
import Card from "../../components/Card";
import EmptyState from "../../components/common/EmptyState";
import Tag from "../../components/common/Tag";
import { divisionName } from "../../config/divisions";

// onDecide(id, "accepted" | "declined") must return a promise.
export default function JoinRequestList({ requests, onDecide }) {
  const [busyId, setBusyId] = useState(null);
  const [confirmId, setConfirmId] = useState(null);
  const [error, setError] = useState("");

  async function decide(id, decision) {
    setBusyId(id);
    setError("");
    try {
      await onDecide(id, decision);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusyId(null);
      setConfirmId(null);
    }
  }

  if (!requests.length) {
    return <Card><EmptyState title="No pending requests" text="New applications will appear here." /></Card>;
  }

  return (
    <div className="list">
      {error && <p className="error" role="alert">{error}</p>}
      {requests.map((r) => {
        const busy = busyId === r.id;
        return (
          <Card key={r.id}>
            <div className="row">
              <div className="row-main">
                <Avatar name={r.name} />
                <div>
                  <b>{r.name}</b> <Tag outline>{divisionName(r.division)}</Tag>
                  <div className="muted">{r.why}</div>
                  <div>{r.skills.map((s) => <Tag key={s}>{s}</Tag>)}</div>
                </div>
              </div>
              <div className="actions">
                <Button size="sm" disabled={busy} onClick={() => decide(r.id, "accepted")}>Accept</Button>
                {confirmId === r.id ? (
                  <Button size="sm" variant="danger" disabled={busy} onClick={() => decide(r.id, "declined")}>Confirm decline</Button>
                ) : (
                  <Button size="sm" variant="outline" disabled={busy} onClick={() => setConfirmId(r.id)}>Decline</Button>
                )}
              </div>
            </div>
            <details className="details">
              <summary>See application</summary>
              <dl>
                <dt>University ID</dt><dd>{r.uniId}</dd>
                <dt>Email</dt><dd>{r.email}</dd>
                <dt>Contact</dt><dd>{r.contact}</dd>
                <dt>GitHub</dt><dd>{r.github || "-"}</dd>
                <dt>LinkedIn</dt><dd>{r.linkedin || "-"}</dd>
                {r.extra && (<><dt>Extra</dt><dd>{r.extra}</dd></>)}
              </dl>
            </details>
          </Card>
        );
      })}
    </div>
  );
}
