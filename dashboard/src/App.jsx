import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import { ROLE_HOME, STAFF_ROLES } from "./services/auth";
import ProtectedRoute from "./components/common/ProtectedRoute";
import DashboardLayout from "./layouts/DashboardLayout";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import ExecutiveClubOverview from "./pages/executive/ClubOverview";
import ExecutiveManageDivisions from "./pages/executive/ManageDivisions";
import ExecutiveManageMembers from "./pages/executive/ManageMembers";
import ExecutiveManageEvents from "./pages/executive/ManageEvents";
import ExecutiveManageProjects from "./pages/executive/ManageProjects";
import ExecutiveReports from "./pages/executive/Reports";
import HeadActivities from "./pages/head/Activities";
import HeadApplications from "./pages/head/Applications";
import HeadAttendance from "./pages/head/Attendance";
import HeadDivisionOverview from "./pages/head/DivisionOverview";
import HeadMaterials from "./pages/head/Materials";
import HeadRoadmap from "./pages/head/Roadmap";
import HeadMemberProgress from "./pages/head/MemberProgress";
import HeadProjects from "./pages/head/Projects";
import HeadReports from "./pages/head/Reports";
import HeadResponsibilities from "./pages/head/Responsibilities";
import HeadTeamManagement from "./pages/head/TeamManagement";
import HeadTraining from "./pages/head/Training";
import HeadViewMembers from "./pages/head/ViewMembers";
import Announcements from "./pages/head/Announcements";
import MentorGiveFeedback from "./pages/mentor/GiveFeedback";
import MentorMentees from "./pages/mentor/Mentees";
import MentorMenteeProfiles from "./pages/mentor/MenteeProfiles";
import MentorMaterials from "./pages/mentor/MentorMaterials";
import MentorOverview from "./pages/mentor/MentorOverview";
import MentorProjects from "./pages/mentor/MentorProjects";
import MentorReports from "./pages/mentor/MentorReports";
import MentorTraining from "./pages/mentor/MentorTraining";
import MentorReviews from "./pages/mentor/Reviews";
import MentorSessions from "./pages/mentor/Sessions";
export default function App() {
  const { user } = useAuth();
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        path="/"
        element={
          <Navigate
            to={user ? ROLE_HOME[user.role] || "/login" : "/login"}
            replace
          />
        }
      />

      {/* Every dashboard page sits inside the layout. Each route checks the role. */}
     <Route
  element={
    <ProtectedRoute roles={STAFF_ROLES}>
      <DashboardLayout />
    </ProtectedRoute>
  }
>
        <Route path="/executive/overview" element={<ProtectedRoute roles={["executive"]}><ExecutiveClubOverview /></ProtectedRoute>} />
        <Route path="/executive/divisions" element={<ProtectedRoute roles={["executive"]}><ExecutiveManageDivisions /></ProtectedRoute>} />
        <Route path="/executive/members" element={<ProtectedRoute roles={["executive"]}><ExecutiveManageMembers /></ProtectedRoute>} />
        <Route path="/executive/events" element={<ProtectedRoute roles={["executive"]}><ExecutiveManageEvents /></ProtectedRoute>} />
        <Route path="/executive/projects" element={<ProtectedRoute roles={["executive"]}><ExecutiveManageProjects /></ProtectedRoute>} />
        <Route path="/executive/reports" element={<ProtectedRoute roles={["executive"]}><ExecutiveReports /></ProtectedRoute>} />
        <Route path="/head/overview" element={<ProtectedRoute roles={["division_head"]}><HeadDivisionOverview /></ProtectedRoute>} />
        <Route path="/head/members" element={<ProtectedRoute roles={["division_head"]}><HeadViewMembers /></ProtectedRoute>} />
        <Route path="/head/applications" element={<ProtectedRoute roles={["division_head"]}><HeadApplications /></ProtectedRoute>} />
        <Route path="/head/responsibilities" element={<ProtectedRoute roles={["division_head"]}><HeadResponsibilities /></ProtectedRoute>} />
        <Route path="/head/member-progress" element={<ProtectedRoute roles={["division_head"]}><HeadMemberProgress /></ProtectedRoute>} />
        <Route path="/head/activities" element={<ProtectedRoute roles={["division_head"]}><HeadActivities tab="manage" /></ProtectedRoute>} />
        <Route path="/head/activities/create" element={<ProtectedRoute roles={["division_head"]}><HeadActivities tab="create" /></ProtectedRoute>} />
        <Route path="/head/schedule" element={<ProtectedRoute roles={["division_head"]}><HeadActivities tab="schedule" /></ProtectedRoute>} />
        <Route path="/head/projects" element={<ProtectedRoute roles={["division_head"]}><HeadProjects tab="progress" /></ProtectedRoute>} />
        <Route path="/head/projects/create" element={<ProtectedRoute roles={["division_head"]}><HeadProjects tab="create" /></ProtectedRoute>} />
        <Route path="/head/projects/assign" element={<ProtectedRoute roles={["division_head"]}><HeadProjects tab="assign" /></ProtectedRoute>} />
        <Route path="/head/training" element={<ProtectedRoute roles={["division_head"]}><HeadTraining tab="manage" /></ProtectedRoute>} />
        <Route path="/head/training/create" element={<ProtectedRoute roles={["division_head"]}><HeadTraining tab="create" /></ProtectedRoute>} />
        <Route path="/head/attendance" element={<ProtectedRoute roles={["division_head"]}><HeadAttendance /></ProtectedRoute>} />
        <Route path="/head/materials" element={<ProtectedRoute roles={["division_head"]}><HeadMaterials /></ProtectedRoute>} />
        <Route
  path="/head/roadmap"
  element={
    <ProtectedRoute roles={["division_head"]}>
      <HeadRoadmap />
    </ProtectedRoute>
  }
/>
        <Route path="/head/teams" element={<ProtectedRoute roles={["division_head"]}><HeadTeamManagement /></ProtectedRoute>} />
        <Route path="/head/announcements" element={<ProtectedRoute roles={["division_head"]}><Announcements /></ProtectedRoute>} />
        <Route path="/head/reports" element={<ProtectedRoute roles={["division_head"]}><HeadReports /></ProtectedRoute>} />
         <Route path="/mentor/overview" element={<ProtectedRoute roles={["mentor"]}><MentorOverview /></ProtectedRoute>} />
                <Route path="/mentor/mentees" element={<ProtectedRoute roles={["mentor"]}><MentorMentees tab="list" /></ProtectedRoute>} />
                <Route path="/mentor/profiles" element={<ProtectedRoute roles={["mentor"]}><MentorMenteeProfiles /></ProtectedRoute>} />
                <Route path="/mentor/mentee-progress" element={<ProtectedRoute roles={["mentor"]}><MentorMentees tab="progress" /></ProtectedRoute>} />
                <Route path="/mentor/sessions" element={<ProtectedRoute roles={["mentor"]}><MentorSessions tab="upcoming" /></ProtectedRoute>} />
                <Route path="/mentor/sessions/schedule" element={<ProtectedRoute roles={["mentor"]}><MentorSessions tab="schedule" /></ProtectedRoute>} />
                <Route path="/mentor/sessions/history" element={<ProtectedRoute roles={["mentor"]}><MentorSessions tab="history" /></ProtectedRoute>} />
                <Route path="/mentor/projects" element={<ProtectedRoute roles={["mentor"]}><MentorProjects tab="view" /></ProtectedRoute>} />
                <Route path="/mentor/projects/progress" element={<ProtectedRoute roles={["mentor"]}><MentorProjects tab="progress" /></ProtectedRoute>} />
                <Route path="/mentor/projects/feedback" element={<ProtectedRoute roles={["mentor"]}><MentorProjects tab="feedback" /></ProtectedRoute>} />
                <Route path="/mentor/reviews" element={<ProtectedRoute roles={["mentor"]}><MentorReviews tab="pending" /></ProtectedRoute>} />
                <Route path="/mentor/reviews/done" element={<ProtectedRoute roles={["mentor"]}><MentorReviews tab="done" /></ProtectedRoute>} />
                <Route path="/mentor/feedback" element={<ProtectedRoute roles={["mentor"]}><MentorGiveFeedback /></ProtectedRoute>} />
                <Route path="/mentor/training" element={<ProtectedRoute roles={["mentor"]}><MentorTraining tab="history" /></ProtectedRoute>} />
                <Route path="/mentor/training/create" element={<ProtectedRoute roles={["mentor"]}><MentorTraining tab="create" /></ProtectedRoute>} />
                <Route path="/mentor/materials" element={<ProtectedRoute roles={["mentor"]}><MentorMaterials /></ProtectedRoute>} />
                <Route path="/mentor/reports" element={<ProtectedRoute roles={["mentor"]}><MentorReports /></ProtectedRoute>} />
           </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
