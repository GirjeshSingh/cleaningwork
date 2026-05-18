import React, { useEffect, useState } from "react";
import {
  getSummary,
  getVolunteerStats,
  getAvgResolutionTime,
  getVolunteerResolutionTime,
  getComplaintCategories,
  getUserRoles,
  getAllIssues,
  assignIssueToVolunteer
} from "../services/issueService"; // ✅ make sure these are defined
import "../styles/Dashboard.css";
import DashboardLayout from "./DashboardLayout";
import IssueSummaryChart from "./charts/IssueSummaryChart";
import VolunteerStatsChart from "./charts/VolunteerStatsChart";
import ResolutionTimeChart from "./charts/ResolutionTimeChart";
import ComplaintCategoriesChart from "./charts/ComplaintCategoriesChart";
import UserRolesChart from "./charts/UserRolesChart";
import IssueList from "./IssueList";   // ✅ reuse IssueList
import IssueForm from "./IssueForm";   // ✅ reuse IssueForm

function AdminDashboard() {
  const [summary, setSummary] = useState({});
  const [volunteerStats, setVolunteerStats] = useState([]);
  const [avgTime, setAvgTime] = useState(null);
  const [volunteerTimes, setVolunteerTimes] = useState([]);
  const [complaintCategories, setComplaintCategories] = useState({});
  const [userRoles, setUserRoles] = useState({});
  const [issues, setIssues] = useState([]);
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [volunteerId, setVolunteerId] = useState("");

  const token = localStorage.getItem("token");

  const fetchData = async () => {
    try {
      const summaryRes = await getSummary(token);
      setSummary(summaryRes.data);

      const statsRes = await getVolunteerStats(token);
      setVolunteerStats(statsRes.data);

      const avgRes = await getAvgResolutionTime(token);
      setAvgTime(avgRes.data);

      const volunteerRes = await getVolunteerResolutionTime(token);
      setVolunteerTimes(volunteerRes.data);

      const categoriesRes = await getComplaintCategories(token);
      setComplaintCategories(categoriesRes.data);

      const rolesRes = await getUserRoles(token);
      setUserRoles(rolesRes.data);

      const issuesRes = await getAllIssues(token);
      setIssues(issuesRes.data);
    } catch (err) {
      console.error("❌ Error fetching admin data:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAssign = async () => {
    try {
      await assignIssueToVolunteer(selectedIssue._id, volunteerId, token);
      alert("✅ Issue assigned successfully!");
      setSelectedIssue(null);
      setVolunteerId("");
      fetchData(); // refresh after assignment
    } catch (err) {
      console.error("❌ Error assigning issue:", err);
    }
  };

  return (
    <DashboardLayout>
      <div className="dashboard admin-theme">
        <h1>Admin Dashboard</h1>

        {/* Dynamic stats */}
        <div className="stats">
          <div className="card">Issues Reported: {summary.totalIssues || 0}</div>
          <div className="card">Resolved: {summary.resolvedIssues || 0}</div>
          <div className="card">Pending: {summary.pendingIssues || 0}</div>
          <div className="card">In Progress: {summary.inProgressIssues || 0}</div>
        </div>

        {/* Volunteer stats list */}
        <div className="activity">
          <h2>Volunteer Stats</h2>
          <ul>
            {volunteerStats.map((v, i) => (
              <li key={i}>
                {v.volunteerName} — Resolved: {v.resolvedCount}
              </li>
            ))}
          </ul>
        </div>

        {/* Resolution times list */}
        <div className="activity">
          <h2>Resolution Times</h2>
          <p>Overall Avg: {avgTime?.avgResolutionTimeHours || "No data"} hours</p>
          <ul>
            {volunteerTimes.map((v, i) => (
              <li key={i}>
                {v.volunteerName} — Avg: {v.avgResolutionTimeHours} hours
              </li>
            ))}
          </ul>
        </div>

        {/* Statistics & Analytics */}
        <div className="activity">
          <IssueSummaryChart summary={summary} />
          <VolunteerStatsChart stats={volunteerStats} />
          <ResolutionTimeChart resolutionStats={{ overallAvg: avgTime?.avgResolutionTimeHours, volunteers: volunteerTimes }} />
          <ComplaintCategoriesChart categories={complaintCategories} />
          <UserRolesChart roles={userRoles} />
        </div>

        {/* All Issues List */}
        <div className="activity">
          <h2>All Reported Issues</h2>
          <IssueList issues={issues} onSelect={(issue) => setSelectedIssue(issue)} />
        </div>

        {/* Assign form */}
        {selectedIssue && (
          <div className="assign-form">
            <h2>Assign Issue</h2>
            <p><strong>Title:</strong> {selectedIssue.title}</p>
            <p><strong>Description:</strong> {selectedIssue.description}</p>
            <p><strong>Location:</strong> {selectedIssue.location}</p>
            {selectedIssue.latitude && selectedIssue.longitude && (
              <>
                <p><strong>Coordinates:</strong> {selectedIssue.latitude}, {selectedIssue.longitude}</p>
                <img
                  src={`https://staticmap.openstreetmap.de/staticmap.php?center=${encodeURIComponent(
                    selectedIssue.latitude
                  )},${encodeURIComponent(selectedIssue.longitude)}&zoom=15&size=400x200&markers=${encodeURIComponent(
                    selectedIssue.latitude
                  )},${encodeURIComponent(selectedIssue.longitude)},red-pushpin`}
                  alt={`Map of ${selectedIssue.location}`}
                  style={{ width: "100%", maxWidth: "400px", marginTop: "10px", borderRadius: "8px" }}
                />
              </>
            )}
            <p><strong>Category:</strong> {selectedIssue.category}</p>
            <p><strong>Priority:</strong> {selectedIssue.priority}</p>
            <input
              type="text"
              placeholder="Enter Volunteer ID"
              value={volunteerId}
              onChange={(e) => setVolunteerId(e.target.value)}
            />
            <button onClick={handleAssign}>Assign to Volunteer</button>
          </div>
        )}

        {/* Static actions */}
        <div className="actions">
          <h2>Quick Actions</h2>
          <button onClick={fetchData}>Refresh Data</button>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default AdminDashboard;