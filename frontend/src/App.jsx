import TestMap from "./components/TestMap.jsx";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./Login.jsx";
import Register from "./Register.jsx";
import Dashboard from "./Dashboard.jsx";
import LandingPage from "./components/LandingPage";

// Dashboards
import UserDashboard from "./components/UserDashboard.jsx";
import UserHome from "./components/UserHome.jsx";
import UserReportIssue from "./components/UserReportIssue.jsx";
import UserMyIssues from "./components/UserMyIssues.jsx";
import UserFeedback from "./components/UserFeedback.jsx";
import UserProfile from "./components/UserProfile.jsx";
import Logout from "./components/Logout.jsx";
import VolunteerDashboard from "./components/VolunteerDashboard.jsx";
import AdminDashboard from "./components/AdminDashboard.jsx";

// Route protection
import ProtectedRoute from "./ProtectedRoute.jsx";
import Unauthorized from "./components/Unauthorized.jsx";


function App() {
  return (
    <Router>
      <Routes>
        {/* other routes */}
        <Route path="/test-map" element={<TestMap />} />
        {/* Public routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />

        {/* User dashboard with nested routes */}
        <Route
          path="/user-dashboard/*"
          element={
            <ProtectedRoute allowedRoles={["user"]}>
              <UserDashboard />
            </ProtectedRoute>
          }
        >
          <Route index element={<UserHome />} />
          <Route path="report" element={<UserReportIssue />} />
          <Route path="issues" element={<UserMyIssues />} />
          <Route path="feedback" element={<UserFeedback />} />
          <Route path="profile" element={<UserProfile />} />
          <Route path="logout" element={<Logout />} />
        </Route>

        {/* Volunteer dashboard */}
        <Route
          path="/volunteer-dashboard"
          element={
            <ProtectedRoute allowedRoles={["volunteer"]}>
              <VolunteerDashboard />
            </ProtectedRoute>
          }
        />

        {/* Admin dashboard */}
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* Unauthorized fallback */}
        <Route path="/unauthorized" element={<Unauthorized />} />
      </Routes>
    </Router>
  );
}

export default App;
