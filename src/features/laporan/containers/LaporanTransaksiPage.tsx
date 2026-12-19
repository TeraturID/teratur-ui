import React from "react";
import { MainLayout } from "@/app/layouts/MainLayout";
import { LaporanTransaksiContent } from "./LaporanTransaksiContent";

export const LaporanTransaksiPage: React.FC = () => (
  <MainLayout>
    <LaporanTransaksiContent />
  </MainLayout>
);
