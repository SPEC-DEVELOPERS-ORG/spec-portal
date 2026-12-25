import { Fragment, useEffect, useRef, useState } from "react";
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import Avatar from "../../components/Avatar";
import Button from "../../components/common/Button";
import Card from "../../components/Card";
import EmptyState from "../../components/common/EmptyState";
import Tag from "../../components/common/Tag";
import { divisionName } from "../../config/divisions";
import "./applications.css";

function cleanValue(value) {
  if (typeof value !== "string" && typeof value !== "number") return "";
  const text = String(value).trim();
  return /^(?:-|null|undefined|n\/a)$/i.test(text) ? "" : text;
}

function emailLink(value) {
  const email = cleanValue(value);
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? `mailto:${email}` : null;
}

function contactLink(value) {
  const contact = cleanValue(value);
  if (!contact) return null;

  if (/^@[a-z\d_]{5,32}$/i.test(contact)) {
    return { href: `https://t.me/${contact.slice(1)}`, icon: MessageCircle, external: true };
  }

  if (/^https:\/\//i.test(contact)) {
    try {
      const url = new URL(contact);
      if (url.protocol === "https:") {
        return { href: url.href, icon: ExternalLink, external: true };
      }
    } catch {
      return null;
    }
  }

  if (/^\+?[\d\s().-]+$/.test(contact)) {
    const digits = contact.replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15) return null;
    const phone = contact.startsWith("00")
      ? `+${digits.slice(2)}`
      : contact.startsWith("+")
        ? `+${digits}`
        : digits;
    return { href: `tel:${phone}`, icon: Phone, external: false };
  }

  return null;
}

function githubLink(value) {
  const username = cleanValue(value);
  if (!username) return null;

  const validUsername = /^[A-Za-z\d](?:[A-Za-z\d-]{0,37}[A-Za-z\d])?$/;
  if (validUsername.test(username)) return `https://github.com/${username}`;

  try {
    const url = new URL(username);
    const parts = url.pathname.split("/").filter(Boolean);
    if (
      url.protocol === "https:" &&
      ["github.com", "www.github.com"].includes(url.hostname.toLowerCase()) &&
      parts.length === 1 &&
      validUsername.test(parts[0])
    ) {
      return `https://github.com/${parts[0]}`;
    }
  } catch {
    return null;
  }

  return null;
}

function linkedinLink(value) {
  const slug = cleanValue(value);
  if (!slug) return null;

  const validSlug = /^[A-Za-z\d][A-Za-z\d-]{0,99}$/;
  if (validSlug.test(slug)) return `https://www.linkedin.com/in/${slug}`;

  try {
    const url = new URL(slug);
    const parts = url.pathname.split("/").filter(Boolean);
    if (
      url.protocol === "https:" &&
      ["linkedin.com", "www.linkedin.com", "m.linkedin.com"].includes(url.hostname.toLowerCase()) &&
      parts.length === 2 &&
      parts[0] === "in" &&
      validSlug.test(parts[1])
    ) {
      return `https://www.linkedin.com/in/${parts[1]}`;
    }
  } catch {
    return null;
  }

  return null;
}

function httpsLink(value) {
  const text = cleanValue(value);
  if (!text) return null;

  try {
    const url = new URL(text);
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}

function formatApplicationType(value) {
  const text = cleanValue(value);
  const normalized = text.toLowerCase().replace(/[\s_-]+/g, " ").trim();
  if (/^(group|team)( application)?$/.test(normalized)) return "Group";
  if (/^(solo|individual)( application)?$/.test(normalized)) return "Individual";
  return text;
}

function DetailValue({ value, href, icon: Icon, external = false }) {
  const text = cleanValue(value);
  if (!text) return <span className="detail-unavailable">Unavailable</span>;
  if (!href) return <span>{text}</span>;

  return (
    <a
      className="detail-link"
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      {Icon && <Icon size={15} strokeWidth={1.8} aria-hidden="true" />}
      <span>{text}</span>
      {external && <ExternalLink size={13} aria-hidden="true" />}
    </a>
  );
}

function ApplicationDetails({ request }) {
  const universityId = cleanValue(request.uniId ?? request.studentId);
  const [copyState, setCopyState] = useState("");
  const resetTimer = useRef(null);

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  async function copyUniversityId() {
    if (!universityId) return;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(universityId);
      } else {
        const input = document.createElement("textarea");
        input.value = universityId;
        input.setAttribute("readonly", "");
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        const copied = document.execCommand("copy");
        input.remove();
        if (!copied) throw new Error("Clipboard copy failed");
      }

      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }

    window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setCopyState(""), 1800);
  }

  const contact = contactLink(request.contact);
  const memberRows = Array.isArray(request.teamMembers)
    ? request.teamMembers
    : Array.isArray(request.members)
      ? request.members
      : [];
  const teamMembers = memberRows
    .map((member) => {
      if (typeof member === "string") return member;
      return [member?.name, member?.id ?? member?.studentId].filter(Boolean).join(" · ");
    })
    .filter(Boolean)
    .join(", ");
  const optionalDetails = [
    { label: "Year of Study", value: request.yearOfStudy ?? request.year },
    { label: "Department", value: request.department },
      { label: "Application Type", value: formatApplicationType(request.registrationType ?? request.applyType ?? request.type) },
    { label: "Group Name", value: request.groupName ?? request.teamName },
      { label: "Team Description", value: request.teamDescription ?? request.groupDescription },
      { label: "Team Leader", value: request.teamLeader ?? request.leaderName },
    { label: "Team Size", value: request.teamSize },
    { label: "Team Members", value: teamMembers },
      { label: "Experience", value: request.experienceLevel ?? request.experience },
      { label: "Technical Interests", value: Array.isArray(request.interests) ? request.interests.join(", ") : request.interests },
      { label: "Preferred Responsibilities", value: Array.isArray(request.preferredResponsibilities) ? request.preferredResponsibilities.join(", ") : request.preferredResponsibilities },
    { label: "Portfolio", value: request.portfolio, href: httpsLink(request.portfolio) },
    { label: "Project Title", value: request.projectTitle },
    { label: "Project Description", value: request.projectDesc ?? request.projectDescription },
    { label: "Skills", value: Array.isArray(request.skills) ? request.skills.join(", ") : request.skills },
    { label: "Motivation", value: request.motivation ?? request.why },
    { label: "Additional Information", value: request.somethingWeShouldKnow ?? request.extra },
    {
      label: "Solo Agreement",
      value: typeof request.soloAgree === "boolean" ? (request.soloAgree ? "Agreed" : "Not agreed") : "",
    },
  ].filter((detail) => cleanValue(detail.value));

  return (
    <dl>
      <dt>University ID</dt>
      <dd>
        {universityId ? (
          <button
            type="button"
            className="detail-copy"
            onClick={copyUniversityId}
            aria-label={`Copy university ID ${universityId}`}
          >
            {copyState === "copied" ? (
              <Check size={15} aria-hidden="true" />
            ) : (
              <Copy size={15} aria-hidden="true" />
            )}
            <span>{universityId}</span>
            {copyState && (
              <span className="detail-copy-feedback" role="status">
                {copyState === "copied" ? "Copied!" : "Could not copy"}
              </span>
            )}
          </button>
        ) : (
          <span className="detail-unavailable">Unavailable</span>
        )}
      </dd>

      <dt>Email</dt>
      <dd><DetailValue value={request.email} href={emailLink(request.email)} icon={Mail} /></dd>

      <dt>Contact</dt>
      <dd>
        <DetailValue
          value={request.contact}
          href={contact?.href}
          icon={contact?.icon}
          external={contact?.external}
        />
      </dd>

      <dt>GitHub</dt>
      <dd><DetailValue value={request.github} href={githubLink(request.github)} external /></dd>

      <dt>LinkedIn</dt>
      <dd><DetailValue value={request.linkedin} href={linkedinLink(request.linkedin)} external /></dd>
      {optionalDetails.map((detail) => (
        <Fragment key={detail.label}>
          <dt>{detail.label}</dt>
          <dd>
            {detail.href ? (
              <DetailValue value={detail.value} href={detail.href} external />
            ) : (
              String(detail.value)
            )}
          </dd>
        </Fragment>
      ))}
      {memberRows.some((member) => member && typeof member === "object") && <>
        <dt>Proposed member details</dt>
        <dd>
          <ul className="application-team-member-details">
            {memberRows.filter((member) => member && typeof member === "object").map((member, index) => {
              const values = [
                ["University ID", member.uniId ?? member.universityId ?? member.studentId],
                ["Experience", member.experienceLevel ?? member.experience ?? member.level],
                ["Skills", member.skills],
                ["Interests", member.interests ?? member.technicalInterests],
                ["Preferred responsibilities", member.preferredResponsibilities ?? member.preferredRoles],
              ].map(([label, value]) => [label, Array.isArray(value) ? value.join(", ") : value])
                .filter(([, value]) => cleanValue(value));

              return <li key={member.id ?? member.studentId ?? `${member.name ?? "member"}-${index}`}>
                <b>{member.name || member.fullName || `Member ${index + 1}`}</b>
                {values.length > 0 && <span>{values.map(([label, value]) => `${label}: ${value}`).join(" · ")}</span>}
              </li>;
            })}
          </ul>
        </dd>
      </>}
    </dl>
  );
}

// onDecide(id, "accepted" | "declined", registrationType) must return a promise.
export default function JoinRequestList({
  requests,
  onDecide,
  emptyText = "New applications will appear here.",
}) {
  const [busyId, setBusyId] = useState(null);
  const [confirmId, setConfirmId] = useState(null);
  const [error, setError] = useState("");

  async function decide(id, decision, registrationType) {
    setBusyId(id);
    setError("");
    try {
      await onDecide(id, decision, registrationType);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusyId(null);
      setConfirmId(null);
    }
  }

  if (!requests.length) {
    return <Card><EmptyState title="No pending requests" text={emptyText} /></Card>;
  }

  return (
    <div className="list">
      {error && <p className="error" role="alert">{error}</p>}
      {requests.map((r) => {
        const busy = busyId === r.id;
        const applicantName = r.name || r.fullName || "Applicant";
        const applicationType = formatApplicationType(r.registrationType || r.applyType || r.type);
        const groupApplication = applicationType === "Group";
        const teamMembers = Array.isArray(r.teamMembers)
          ? r.teamMembers
          : Array.isArray(r.members)
            ? r.members
            : [];
        const skills = Array.isArray(r.skills) ? r.skills : [];
        return (
          <Card key={r.id}>
            <div className="row">
              <div className="row-main">
                <Avatar name={applicantName} />
                <div>
                  <b>{applicantName}</b> <Tag outline>{divisionName(r.division)}</Tag>{applicationType && <Tag>{applicationType}</Tag>}
                  {(r.motivation || r.why) && <div className="muted">{r.motivation || r.why}</div>}
                  {groupApplication && teamMembers.length > 0 && <div className="muted">Team {r.groupName || r.teamName || ""}: {teamMembers.map((member) => typeof member === "string" ? member : [member?.name, member?.id ?? member?.studentId].filter(Boolean).join(" · ")).filter(Boolean).join(", ")}</div>}
                  <div>{skills.map((skill) => <Tag key={skill}>{skill}</Tag>)}</div>
                </div>
              </div>
              <div className="actions">
                {groupApplication ? (
                  <span className="muted">The Division Head reviews this group as one team in Team Management.</span>
                ) : (
                  <>
                    <Button size="sm" disabled={busy} onClick={() => decide(r.id, "accepted", r.registrationType || r.applyType || r.type)}>Accept</Button>
                    {confirmId === r.id ? (
                      <Button size="sm" variant="danger" disabled={busy} onClick={() => decide(r.id, "declined", r.registrationType || r.applyType || r.type)}>Confirm decline</Button>
                    ) : (
                      <Button size="sm" variant="outline" disabled={busy} onClick={() => setConfirmId(r.id)}>Decline</Button>
                    )}
                  </>
                )}
              </div>
            </div>
            <details className="details">
              <summary>See application</summary>
              <ApplicationDetails request={r} />
            </details>
          </Card>
        );
      })}
    </div>
  );
}
