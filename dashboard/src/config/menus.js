// Sidebar navigation items for each role.
export const MENUS = {
  executive: [
    { label: "Club Overview", path: "/executive/overview" },
    { label: "Manage Divisions", path: "/executive/divisions" },
    { label: "Manage Members", path: "/executive/members" },
    { label: "Manage Events", path: "/executive/events" },
    { label: "Manage Projects", path: "/executive/projects" },
    { label: "Reports", path: "/executive/reports" },
  ],

  division_head: [
  { label: "Division Overview", path: "/head/overview" },
  { label: "Applications", path: "/head/applications" },
  { label: "Manage Members", path: "/head/members" },
  { label: "Team Management", path: "/head/teams" },

  {
    group: "Management",
    items: [
      { label: "Responsibilities", path: "/head/responsibilities" },
      { label: "Member Progress", path: "/head/member-progress" },
      { label: "Manage Activities", path: "/head/activities" },
      { label: "Manage Projects", path: "/head/projects" },
      { label: "Training Sessions", path: "/head/training" },
      { label: "Attendance", path: "/head/attendance" },
    ],
  },

  {
    group: "Learning",
    items: [
      { label: "Learning Materials", path: "/head/materials" },
      { label: "Learning Roadmap", path: "/head/roadmap" },
    ],
  },

  { label: "Announcements", path: "/head/announcements" },
  { label: "Progress Reports", path: "/head/reports" },
],
  mentor: [
    { label: "Mentor Overview", path: "/mentor/overview" },
    {
      group: "My Mentees",
      items: [
        { label: "Assigned Mentees", path: "/mentor/mentees" },
        { label: "Mentee Profiles", path: "/mentor/profiles" },
        { label: "Mentee Progress", path: "/mentor/mentee-progress" },
      ],
    },
    {
      group: "Mentorship Sessions",
      items: [
        { label: "Schedule Session", path: "/mentor/sessions/schedule" },
        { label: "Upcoming Sessions", path: "/mentor/sessions" },
        { label: "Session History", path: "/mentor/sessions/history" },
      ],
    },
    {
      group: "Assigned Projects",
      items: [
        { label: "View Projects", path: "/mentor/projects" },
        { label: "Project Progress", path: "/mentor/projects/progress" },
        { label: "Project Feedback", path: "/mentor/projects/feedback" },
      ],
    },
    {
      group: "Review Submissions",
      items: [
        { label: "Pending Reviews", path: "/mentor/reviews" },
        { label: "Reviewed Submissions", path: "/mentor/reviews/done" },
      ],
    },
    { label: "Give Feedback", path: "/mentor/feedback" },
    {
      group: "Training Activities",
      items: [
        { label: "Create Training", path: "/mentor/training/create" },
        { label: "Training History", path: "/mentor/training" },
      ],
    },
    { label: "Learning Materials", path: "/mentor/materials" },
    { label: "Mentorship Reports", path: "/mentor/reports" },
  ],
};
