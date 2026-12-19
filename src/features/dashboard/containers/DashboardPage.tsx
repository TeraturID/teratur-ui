import React from "react";
import { MainLayout } from "@/app/layouts/MainLayout";
import { DashboardContent } from "./DashboardContent";

export const DashboardPage: React.FC = () => (
  <MainLayout>
    <DashboardContent />
  </MainLayout>
);
