import React from "react";
import DashboardLayout from "../../layouts/dashboard/default";
import PengeluaranContent from "./PengeluaranContent";

const MasterPengeluaran: React.FC = () => {
  return (
    <DashboardLayout>
      <PengeluaranContent />
    </DashboardLayout>
  );
};

export default MasterPengeluaran;
