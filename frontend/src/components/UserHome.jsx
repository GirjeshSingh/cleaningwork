import React, { useEffect, useState } from "react";
import api from "../services/api";
import IssueList from "./IssueList";
import "../styles/Dashboard.css";

function UserHome() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchIssues = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await api.get("/issues", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setIssues(res.data);
    } catch (err) {
      console.error("❌ Error loading issues:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIssues();
  }, []);

  return (
    <div className="dashboard user-theme">
      <h1>Home</h1>

      <div className="stats">
        <div className="card orange">Total Reported: {issues.length}</div>
        <div className="card green">Resolved: {issues.filter((i) => i.status === "Resolved").length}</div>
        <div className="card red">Pending: {issues.filter((i) => i.status === "Pending").length}</div>
        <div className="card blue">In Progress: {issues.filter((i) => i.status === "In Progress").length}</div>
      </div>

      <div className="activity">
        <h2>Recent Reports</h2>
        {loading ? (
          <p>Loading your issues...</p>
        ) : issues.length ? (
          <IssueList issues={issues.slice(0, 5)} />
        ) : (
          <p>You have not reported any issues yet.</p>
        )}
      </div>
    </div>
  );
}

export default UserHome;
