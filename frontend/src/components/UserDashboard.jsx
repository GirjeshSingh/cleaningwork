import React from "react";
import { Outlet } from "react-router-dom";
import DashboardLayout from "./DashboardLayout";

function UserDashboard() {
  return (
    <DashboardLayout>
      <Outlet />
    </DashboardLayout>
  );
}

export default UserDashboard;

