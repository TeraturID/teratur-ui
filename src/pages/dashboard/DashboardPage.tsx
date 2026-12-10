import React from "react";
import { DashboardLayout } from "../../layouts";
import { DashboardStatistik } from "../../components";

const DashboardPage: React.FC = () => {
  return (
    <DashboardLayout>
      <DashboardStatistik />
    </DashboardLayout>
  );
};

export default DashboardPage;
