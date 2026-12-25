import { useState } from "react";
import Card from "../../components/Card";
import Button from "../../components/common/Button";
import Field from "../../components/common/Field";
import PageBanner from "../../components/common/PageBanner";
import "./announcements.css";
const INITIAL_FORM = {
  title: "",
  message: "",
  audience: "both",
  category: "general",
  priority: "normal",
  publishDate: "",
};

export default function Announcements() {
  const [announcements, setAnnouncements] = useState([]);

  const [form, setForm] = useState(INITIAL_FORM);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [activeTab, setActiveTab] = useState("all");

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function getStatus(date) {
    if (!date) return "published";

    const selectedDate = new Date(`${date}T00:00:00`);

    return selectedDate > new Date() ? "scheduled" : "published";
  }

  function handleSubmit(e, saveAsDraft = false) {
    e.preventDefault();

    if (!form.title.trim() || !form.message.trim()) {
      alert("Please enter an announcement title and message.");
      return;
    }

    const announcement = {
      ...form,
      id: editingId || Date.now(),
      status: saveAsDraft ? "draft" : getStatus(form.publishDate),
      createdAt: new Date().toISOString(),
    };

    if (editingId) {
      setAnnouncements((prev) =>
        prev.map((item) =>
          item.id === editingId ? announcement : item
        )
      );
    } else {
      setAnnouncements((prev) => [announcement, ...prev]);
    }

    setForm(INITIAL_FORM);
    setEditingId(null);
    setShowForm(false);
  }

  function handleEdit(item) {
    setForm({
      title: item.title,
      message: item.message,
      audience: item.audience,
      category: item.category,
      priority: item.priority,
      publishDate: item.publishDate,
    });

    setEditingId(item.id);
    setShowForm(true);
  }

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
  <Button
    onClick={() => {
      setForm(INITIAL_FORM);
      setEditingId(null);
      setShowForm(!showForm);
    }}
  >
    + Create Announcement
  </Button>
</div>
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

      {/* Announcement form */}
      {showForm && (
        <Card className="announcement-form">

          <h2>
            {editingId ? "Edit Announcement" : "Create Announcement"}
          </h2>

          <form onSubmit={(e) => handleSubmit(e)}>

            <Field label="Announcement Title">
              <input
                className="field"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Enter announcement title"
                required
              />
            </Field>

            <Field label="Message">
              <textarea
                className="field"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Write your announcement..."
                rows="5"
                required
              />
            </Field>

            <Field label="Audience">
              <select
                className="field"
                name="audience"
                value={form.audience}
                onChange={handleChange}
              >
                <option value="members">Division Members</option>
                <option value="mentors">Division Mentors</option>
                <option value="both">Members and Mentors</option>
              </select>
            </Field>

            <Field label="Category">
              <select
                className="field"
                name="category"
                value={form.category}
                onChange={handleChange}
              >
                <option value="general">General</option>
                <option value="events">Events</option>
                <option value="training">Training</option>
                <option value="important">Important Updates</option>
              </select>
            </Field>

            <Field label="Priority">
              <select
                className="field"
                name="priority"
                value={form.priority}
                onChange={handleChange}
              >
                <option value="normal">Normal</option>
                <option value="high">High Priority</option>
              </select>
            </Field>

            <Field label="Publish Date (optional)">
              <input
                className="field"
                type="date"
                name="publishDate"
                value={form.publishDate}
                onChange={handleChange}
              />
            </Field>

            <div className="form-actions">

              <Button type="submit">
                {editingId ? "Save Changes" : "Publish Announcement"}
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={(e) => handleSubmit(e, true)}
              >
                Save as Draft
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setShowForm(false);
                  setForm(INITIAL_FORM);
                  setEditingId(null);
                }}
              >
                Cancel
              </Button>

            </div>

          </form>
        </Card>
      )}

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
                  variant="outline"
                  onClick={() => handleEdit(item)}
                >
                  Edit
                </Button>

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