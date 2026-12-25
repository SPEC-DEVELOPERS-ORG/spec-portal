import { useState } from "react";
import Card from "../../components/Card";
import Button from "../../components/common/Button";
import PageBanner from "../../components/common/PageBanner";
import "./announcements.css";

export default function Announcements() {
  const [announcements, setAnnouncements] = useState([]);
  const [activeTab, setActiveTab] = useState("all");

  function handleDelete(id) {
    if (!window.confirm("Delete this announcement?")) return;

    setAnnouncements((prev) =>
      prev.filter((item) => item.id !== id)
    );
  }

  const filteredAnnouncements =
    activeTab === "all"
      ? announcements
      : announcements.filter((item) => item.status === activeTab);

  const published = announcements.filter(
    (item) => item.status === "published"
  ).length;

  const drafts = announcements.filter(
    (item) => item.status === "draft"
  ).length;

  const scheduled = announcements.filter(
    (item) => item.status === "scheduled"
  ).length;

  return (
    <div className="page">

      {/* Page heading */}
<PageBanner
  title="Announcements"
  subtitle="Keep your division informed and connected."
  chips={["Division Head", "Communication"]}
/>
<div className="announcement-toolbar">
  <Button disabled title="Announcement publishing is not connected yet">
    + Create Announcement
  </Button>
</div>

<Card>
  <h3>Announcements temporarily unavailable</h3>
  <p className="muted">
    Publishing, saving drafts, and audience notifications are disabled
    until announcement management is connected to the shared backend.
  </p>
</Card>
      {/* Statistics */}
      <div className="stats-grid">

        <Card>
          <h3>{announcements.length}</h3>
          <p>Total Announcements</p>
        </Card>

        <Card>
          <h3>{published}</h3>
          <p>Published</p>
        </Card>

        <Card>
          <h3>{drafts}</h3>
          <p>Drafts</p>
        </Card>

        <Card>
          <h3>{scheduled}</h3>
          <p>Scheduled</p>
        </Card>

      </div>

      {/* Tabs */}
      <div className="announcement-tabs">

        {["all", "published", "draft", "scheduled"].map((tab) => (
          <button
            key={tab}
            className={activeTab === tab ? "active" : ""}
            onClick={() => setActiveTab(tab)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}

      </div>

      {/* Announcement list */}
      <div className="announcement-list">

        {filteredAnnouncements.length === 0 ? (

          <Card>
            <h3>No announcements found</h3>
            <p className="muted">
              Create an announcement to communicate with your division.
            </p>
          </Card>

        ) : (

          filteredAnnouncements.map((item) => (

            <Card key={item.id} className="announcement-card">

              <div className="announcement-header">

                <div>
                  <h3>{item.title}</h3>

                  <span className={`status ${item.status}`}>
                    {item.status}
                  </span>
                </div>

                {item.priority === "high" && (
                  <span className="priority">
                    High Priority
                  </span>
                )}

              </div>

              <p>{item.message}</p>

              <div className="announcement-meta">
                <span>Audience: {item.audience}</span>
                <span>Category: {item.category}</span>
                {item.publishDate && (
                  <span>Date: {item.publishDate}</span>
                )}
              </div>

              <div className="announcement-actions">

                <Button
                  size="sm"
                  variant="danger"
                  onClick={() => handleDelete(item.id)}
                >
                  Delete
                </Button>

              </div>

            </Card>

          ))

        )}

      </div>

    </div>
  );
}
