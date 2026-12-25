import { api, mockReply, USE_MOCK } from "./api";
import { reportDb } from "./mock/reports";

// Expected backend route:
//   GET /reports/club?period=term|all
//   -> { stats: { attendance, newMembers, hackathons, projects },
//        attendanceByDivision: [{ name, value }], membersByMonth: [{ name, value }],
//        topEvents: [{ title, date, attendance }] }

export const getClubReport = ({ period }) =>
  USE_MOCK ? mockReply(reportDb[period]) : api(`/reports/club?period=${period}`);
