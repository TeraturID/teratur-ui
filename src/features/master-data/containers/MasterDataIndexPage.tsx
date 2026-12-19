import React from "react";
import { MainLayout } from "@/app/layouts/MainLayout";
import { MasterDataMenu } from "@/features/master-data/components/MasterDataMenu";

export const MasterDataIndexPage: React.FC = () => {
  return (
    <MainLayout>
      <MasterDataMenu />
    </MainLayout>
  );
};
