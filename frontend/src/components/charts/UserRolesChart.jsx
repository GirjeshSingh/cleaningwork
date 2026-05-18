import React from "react";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

function UserRolesChart({ roles }) {
  // roles should look like:
  // { Admin: 2, Volunteer: 5, User: 21 }

  const labels = Object.keys(roles || {});
  const values = Object.values(roles || {});

  const data = {
    labels,
    datasets: [
      {
        label: "User Roles",
        data: values,
        backgroundColor: [
          "#6366f1", // indigo for Admin
          "#22c55e", // green for Volunteer
          "#f59e0b"  // amber for User
        ],
        borderColor: "#fff",
        borderWidth: 2
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom"
      },
      tooltip: {
        callbacks: {
          label: (context) => `${context.label}: ${context.raw}`
        }
      }
    }
  };

  return (
    <div className="chart-card">
      <h3>User Roles</h3>
      <Pie data={data} options={options} />
    </div>
  );
}

export default UserRolesChart;
