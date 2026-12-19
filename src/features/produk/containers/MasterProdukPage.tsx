import React from "react";
import { MainLayout } from "@/app/layouts/MainLayout";
import { ProdukMaster } from "@/features/produk/components/ProdukMaster";

export const MasterProdukPage: React.FC = () => {
  return (
    <MainLayout>
      <ProdukMaster />
    </MainLayout>
  );
};
