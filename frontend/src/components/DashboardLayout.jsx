import React from "react";
import { Link } from "react-router-dom"; // ✅ for navigation
import "../styles/DashboardLayout.css";

function DashboardLayout({ children }) {
  const role = localStorage.getItem("role"); // store role after login (admin/volunteer/user)

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2>Navigation</h2>
        <ul>
          <li><Link to="/user-dashboard">Home</Link></li>

          {/* User links */}
          {role === "user" && (
            <>
              <li><Link to="/user-dashboard/report">Report Issue</Link></li>
              <li><Link to="/user-dashboard/issues">My Issues</Link></li>
              <li><Link to="/user-dashboard/feedback">Feedback</Link></li>
              <li><Link to="/user-dashboard/profile">Profile</Link></li>
            </>
          )}

          {/* Volunteer links */}
          {role === "volunteer" && (
            <>
              <li><Link to="/volunteer/tasks">Assigned Tasks</Link></li>
              <li><Link to="/volunteer/stats">My Stats</Link></li>
            </>
          )}

          {/* Admin links */}
          {role === "admin" && (
            <>
              <li><Link to="/admin/users">Manage Users</Link></li>
              <li><Link to="/admin/issues">All Issues</Link></li>
              <li><Link to="/admin/stats">Analytics</Link></li>
            </>
          )}

          <li><Link to="/user-dashboard/logout">Logout</Link></li>
        </ul>
      </aside>

      {/* Main content */}
      <main className="main-content">
        {children}
      </main>
    </div>
  );
}

export default DashboardLayout;
