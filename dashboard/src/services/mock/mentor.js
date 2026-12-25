// Sample data for the Mentor pages (mentor: Samuel T.). A mentor only sees assigned mentees, projects and submissions.
export const mentorDb = {
  mentees: [
    { id: 13, name: "Sana Ahmed", division: "dev", skills: ["UI", "Figma", "React"], level: "beginner", goals: "Learn React and build a portfolio.", plan: [], readiness: null, escalated: null, email: "sana@example.com", contact: "@sana_a", joined: "2026-10-03" },
    { id: 19, name: "Yonas Bekele", division: "dev", skills: ["React", "Node.js"], level: "intermediate", goals: "Understand backend basics and databases.", plan: [], readiness: null, escalated: null, email: "yonas@example.com", contact: "0911000002", joined: "2026-11-10" },
    { id: 20, name: "Hiwot Alem", division: "dev", skills: ["Figma", "UI"], level: "beginner", goals: "Move from design to front-end code.", plan: [], readiness: null, escalated: null, email: "hiwot@example.com", contact: "@hiwot_a", joined: "2026-11-15" },
    { id: 15, name: "Ishaan Tadesse", division: "cp", skills: ["Python", "DSA"], level: "beginner", goals: "Solve 100 problems before the next contest.", plan: [], readiness: null, escalated: null, email: "ishaan@example.com", contact: "@ishaan_t", joined: "2026-10-18" },
  ],
  sessions: [
    { id: 1, menteeId: 13, menteeName: "Sana Ahmed", date: "2027-01-08", time: "16:00", place: "Room 101", agenda: "Review the portfolio plan", status: "scheduled", outcome: "", followUps: [] },
    { id: 2, menteeId: 19, menteeName: "Yonas Bekele", date: "2027-01-10", time: "15:00", place: "Online", agenda: "Plan the backend for the bus tracker", status: "scheduled", outcome: "", followUps: [] },
    { id: 3, menteeId: 20, menteeName: "Hiwot Alem", date: "2026-12-10", time: "14:00", place: "Room 101", agenda: "CSS fundamentals", status: "completed", outcome: "Agreed a learning plan for CSS and a small landing page.", followUps: [{ id: 1, text: "Finish the CSS grid exercise", done: false }, { id: 2, text: "Share the landing page draft", done: true }] },
  ],
  projects: [
    { id: 1, name: "Campus Bus Tracker", description: "Live bus times for Jimma University students.", division: "dev", members: [{ id: 13, name: "Sana Ahmed" }, { id: 19, name: "Yonas Bekele" }], progress: 40, milestones: [{ id: 1, title: "Set up the repository", done: true }, { id: 2, title: "Login page", done: true }, { id: 3, title: "Bus list API", done: false }, { id: 4, title: "Map view", done: false }, { id: 5, title: "Deploy", done: false }], feedback: [{ id: 1, text: "Good start. Write the API contract before coding the backend.", date: "2026-12-14" }] },
    { id: 2, name: "Mentor Match", description: "Match new members with senior mentors.", division: "cb", members: [{ id: 20, name: "Hiwot Alem" }, { id: 15, name: "Ishaan Tadesse" }], progress: 25, milestones: [{ id: 1, title: "Collect requirements", done: true }, { id: 2, title: "Design screens", done: false }, { id: 3, title: "Build matching logic", done: false }, { id: 4, title: "Test with mentors", done: false }], feedback: [] },
  ],
  submissions: [
    { id: 1, menteeId: 13, menteeName: "Sana Ahmed", title: "Landing page design", kind: "Assignment", date: "2026-12-20", link: "https://example.com/sana-landing", note: "A responsive landing page for the club.", status: "pending", decision: "", feedback: "" },
    { id: 2, menteeId: 19, menteeName: "Yonas Bekele", title: "Login API", kind: "Coding task", date: "2026-12-21", link: "https://example.com/yonas-api", note: "Express login route with tests.", status: "pending", decision: "", feedback: "" },
    { id: 3, menteeId: 20, menteeName: "Hiwot Alem", title: "Wireframes v2", kind: "Project milestone", date: "2026-12-22", link: "https://example.com/hiwot-wire", note: "Mentor Match screens.", status: "pending", decision: "", feedback: "" },
    { id: 4, menteeId: 15, menteeName: "Ishaan Tadesse", title: "Two sum solutions", kind: "Coding task", date: "2026-12-15", reviewedAt: "2026-12-16", link: "https://example.com/ishaan-two-sum", note: "Three approaches.", status: "reviewed", decision: "approved", feedback: "Clean code. Add the time complexity to each solution." },
  ],
  feedback: [
    { id: 1, menteeId: 20, menteeName: "Hiwot Alem", area: "Design", feedback: "Good wireframes. Add a mobile version next.", improvements: "Check spacing is consistent.", date: "2026-12-12" },
  ],
  training: [
    { id: 1, title: "React components clinic", date: "2027-01-14", time: "15:00", place: "Room 101", topic: "Props and state", attendees: 0 },
    { id: 2, title: "Git basics clinic", date: "2026-12-05", time: "15:00", place: "Room 204", topic: "Commits and branches", attendees: 6 },
  ],
  materials: [
    { id: 1, title: "React: Learn", type: "Article", link: "https://react.dev/learn" },
    { id: 2, title: "freeCodeCamp learning paths", type: "Course", link: "https://www.freecodecamp.org/learn" },
  ],
  reports: [{ id: 1, period: "Term 1, 2026", date: "2026-11-28", status: "Submitted" }],
};
