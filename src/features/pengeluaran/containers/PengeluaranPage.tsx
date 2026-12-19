import React from "react";
import { MainLayout } from "@/app/layouts/MainLayout";
import { PengeluaranContent } from "@/features/pengeluaran/containers/PengeluaranContent";

export const PengeluaranPage: React.FC = () => {
  return (
    <MainLayout>
      <PengeluaranContent />
    </MainLayout>
  );
};
