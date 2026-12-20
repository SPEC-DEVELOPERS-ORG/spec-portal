// Sidebar items for each role. The same layout reads this file.
export const MENUS = {
  executive: [
    { label: "Club Overview", path: "/executive/overview" },
    { label: "Manage Divisions", path: "/executive/divisions" },
    { label: "Manage Members", path: "/executive/members" },
    { label: "Manage Events", path: "/executive/events" },
    { label: "Manage Projects", path: "/executive/projects" },
    { label: "Reports", path: "/executive/reports" },
  ],
  division_lead: [
    { label: "Division Overview", path: "/lead/overview" },
    { label: "Manage Members", path: "/lead/members" },
    { label: "Manage Activities", path: "/lead/activities" },
    { label: "Division Projects", path: "/lead/projects" },
    { label: "Attendance", path: "/lead/attendance" },
    { label: "Progress Reports", path: "/lead/progress" },
  ],
  mentor: [
    { label: "Assigned Mentees", path: "/mentor/mentees" },
    { label: "Assigned Projects", path: "/mentor/projects" },
    { label: "Review Submissions", path: "/mentor/submissions" },
    { label: "Give Feedback", path: "/mentor/feedback" },
    { label: "Training Activities", path: "/mentor/training" },
    { label: "Reports", path: "/mentor/reports" },
  ],
};
