import React, { useEffect, useState } from "react";
import api from "../services/api";   // ✅ centralized axios config
import "../styles/Dashboard.css";
import DashboardLayout from "./DashboardLayout";
import IssueList from "./IssueList"; // ✅ reuse IssueList component

function VolunteerDashboard() {
  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [completionPhoto, setCompletionPhoto] = useState(null);

  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await api.get("/issues", {
        headers: { Authorization: `Bearer ${token}` }
      });
      // Filter only issues assigned to this volunteer
      const volunteerId = localStorage.getItem("userId");
      const myTasks = res.data.filter(issue => issue.assignedTo === volunteerId);
      setTasks(myTasks);
    } catch (err) {
      console.error("❌ Error fetching volunteer tasks:", err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleResolve = async (taskId) => {
    try {
      const token = localStorage.getItem("token");
      const formData = new FormData();
      if (completionPhoto) formData.append("completionPhoto", completionPhoto);

      await api.put(`/issues/${taskId}/resolve`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data"
        }
      });

      alert("✅ Task resolved successfully!");
      setSelectedTask(null);
      setCompletionPhoto(null);
      fetchTasks(); // refresh tasks after resolving
    } catch (err) {
      console.error("❌ Error resolving task:", err);
    }
  };

  return (
    <DashboardLayout>
      <div className="dashboard volunteer-theme">
        <h1>Volunteer Dashboard</h1>

        {/* Dynamic stats */}
        <div className="stats">
          <div className="card">Tasks Assigned: {tasks.length}</div>
          <div className="card">
            Completed: {tasks.filter(t => t.status === "Resolved").length}
          </div>
          <div className="card">
            Pending: {tasks.filter(t => t.status !== "Resolved").length}
          </div>
        </div>

        {/* Assigned tasks */}
        <div className="activity">
          <h2>My Assigned Tasks</h2>
          <IssueList issues={tasks} />
          {tasks.map(task => (
            <div key={task._id}>
              {task.status !== "Resolved" && (
                <button onClick={() => setSelectedTask(task)}>Resolve</button>
              )}
            </div>
          ))}
        </div>

        {/* Resolve form */}
        {selectedTask && (
          <div className="resolve-form">
            <h2>Resolve Task: {selectedTask.description}</h2>
            <input
              type="file"
              onChange={(e) => setCompletionPhoto(e.target.files[0])}
            />
            <button onClick={() => handleResolve(selectedTask._id)}>
              Upload Completion Photo & Resolve
            </button>
          </div>
        )}

        {/* Static actions */}
        <div className="actions">
          <h2>Quick Actions</h2>
          <button onClick={fetchTasks}>View Assigned Tasks</button>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default VolunteerDashboard;