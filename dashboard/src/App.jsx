import { Navigate, Route, Routes } from "react-router-dom";

import { useAuth } from "./context/AuthContext";
import { ROLE_HOME } from "./services/auth.js";

import ProtectedRoute from "./components/ProtectedRoute";

import DashboardLayout from "./layouts/DashboardLayout";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";

// Executive Pages
import ExecutiveClubOverview from "./pages/executive/ExecutiveClubOverview";
import ExecutiveManageDivisions from "./pages/executive/ExecutiveManageDivisions";
import ExecutiveManageMembers from "./pages/executive/ExecutiveManageMembers";
import ExecutiveManageEvents from "./pages/executive/ExecutiveManageEvents";
import ExecutiveManageProjects from "./pages/executive/ExecutiveManageProjects";
import ExecutiveReports from "./pages/executive/ExecutiveReports";

// Division Lead Pages
import LeadDivisionOverview from "./pages/lead/LeadDivisionOverview";
import LeadManageMembers from "./pages/lead/LeadManageMembers";
import LeadManageActivities from "./pages/lead/LeadManageActivities";
import LeadDivisionProjects from "./pages/lead/LeadDivisionProjects";
import LeadAttendance from "./pages/lead/LeadAttendance";
import LeadProgressReports from "./pages/lead/LeadProgressReports";

// Mentor Pages
import MentorAssignedMentees from "./pages/mentor/MentorAssignedMentees.jsx";
import MentorAssignedProjects from "./pages/mentor/MentorAssignedProjects.jsx";
import MentorReviewSubmissions from "./pages/mentor/MentorReviewSubmissions";
import MentorGiveFeedback from "./pages/mentor/MentorGiveFeedback";
import MentorTrainingActivities from "./pages/mentor/MentorTrainingActivities";
import MentorReports from "./pages/mentor/MentorReports";


export default function App() {
  const { user } = useAuth();

  return (
    <>
    

      <Routes>

        {/* LOGIN */}
        <Route path="/login" element={<Login />} />


        {/* DEFAULT REDIRECTION */}
        <Route
          path="/"
          element={
            <Navigate
              to={user ? ROLE_HOME[user.role] || "/unauthorized" : "/login"}
              replace
            />
          }
        />


        {/* PROTECTED DASHBOARD LAYOUT */}
        <Route
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >

          {/* EXECUTIVE */}
          <Route
            path="/executive/overview"
            element={
              <ProtectedRoute roles={["executive"]}>
                <ExecutiveClubOverview />
              </ProtectedRoute>
            }
          />

          <Route
            path="/executive/divisions"
            element={
              <ProtectedRoute roles={["executive"]}>
                <ExecutiveManageDivisions />
              </ProtectedRoute>
            }
          />

          <Route
            path="/executive/members"
            element={
              <ProtectedRoute roles={["executive"]}>
                <ExecutiveManageMembers />
              </ProtectedRoute>
            }
          />

          <Route
            path="/executive/events"
            element={
              <ProtectedRoute roles={["executive"]}>
                <ExecutiveManageEvents />
              </ProtectedRoute>
            }
          />

          <Route
            path="/executive/projects"
            element={
              <ProtectedRoute roles={["executive"]}>
                <ExecutiveManageProjects />
              </ProtectedRoute>
            }
          />

          <Route
            path="/executive/reports"
            element={
              <ProtectedRoute roles={["executive"]}>
                <ExecutiveReports />
              </ProtectedRoute>
            }
          />


          {/* DIVISION LEAD */}
          <Route
            path="/lead/overview"
            element={
              <ProtectedRoute roles={["division_lead"]}>
                <LeadDivisionOverview />
              </ProtectedRoute>
            }
          />

          <Route
            path="/lead/members"
            element={
              <ProtectedRoute roles={["division_lead"]}>
                <LeadManageMembers />
              </ProtectedRoute>
            }
          />

          <Route
            path="/lead/activities"
            element={
              <ProtectedRoute roles={["division_lead"]}>
                <LeadManageActivities />
              </ProtectedRoute>
            }
          />

          <Route
            path="/lead/projects"
            element={
              <ProtectedRoute roles={["division_lead"]}>
                <LeadDivisionProjects />
              </ProtectedRoute>
            }
          />

          <Route
            path="/lead/attendance"
            element={
              <ProtectedRoute roles={["division_lead"]}>
                <LeadAttendance />
              </ProtectedRoute>
            }
          />

          <Route
            path="/lead/progress"
            element={
              <ProtectedRoute roles={["division_lead"]}>
                <LeadProgressReports />
              </ProtectedRoute>
            }
          />


          {/* MENTOR */}
          <Route
            path="/mentor/mentees"
            element={
              <ProtectedRoute roles={["mentor"]}>
                <MentorAssignedMentees />
              </ProtectedRoute>
            }
          />

          <Route
            path="/mentor/projects"
            element={
              <ProtectedRoute roles={["mentor"]}>
                <MentorAssignedProjects />
              </ProtectedRoute>
            }
          />

          <Route
            path="/mentor/submissions"
            element={
              <ProtectedRoute roles={["mentor"]}>
                <MentorReviewSubmissions />
              </ProtectedRoute>
            }
          />

          <Route
            path="/mentor/feedback"
            element={
              <ProtectedRoute roles={["mentor"]}>
                <MentorGiveFeedback />
              </ProtectedRoute>
            }
          />

          <Route
            path="/mentor/training"
            element={
              <ProtectedRoute roles={["mentor"]}>
                <MentorTrainingActivities />
              </ProtectedRoute>
            }
          />

          <Route
            path="/mentor/reports"
            element={
              <ProtectedRoute roles={["mentor"]}>
                <MentorReports />
              </ProtectedRoute>
            }
          />

        </Route>


        {/* UNAUTHORIZED */}
        <Route
          path="/unauthorized"
          element={<h1>Access Denied</h1>}
        />


        {/* UNKNOWN ROUTES */}
        <Route path="*" element={<NotFound />} />

      </Routes>
    </>
  );
}