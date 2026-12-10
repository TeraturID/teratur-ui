import React from "react";
import { DashboardLayout } from "../../layouts";
import { MasterDataMenu } from "../../components";

const MasterDataIndexPage: React.FC = () => {
  return (
    <DashboardLayout>
      <MasterDataMenu />
    </DashboardLayout>
  );
};

export default MasterDataIndexPage;
