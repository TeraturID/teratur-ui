import React from "react";
import { PublicLayout } from "@/app/layouts/PublicLayout";
import { Seo } from "@/shared/ui/Seo";
import { ROUTES } from "@/shared/constants/routes";
import { PosHero } from "@/features/public/components/PosHero";
import { MarketingFeatureGrid } from "@/features/public/components/MarketingFeatureGrid";
import { MarketingHowItWorks } from "@/features/public/components/MarketingHowItWorks";
import { MarketingTestimonials } from "@/features/public/components/MarketingTestimonials";
import { MarketingCtaBanner } from "@/features/public/components/MarketingCtaBanner";
import {
  FEATURES,
  HOW_IT_WORKS,
  TESTIMONIALS,
} from "@/features/public/data/posPageData";

export const POSPage: React.FC = () => {
  return (
    <PublicLayout>
      <Seo
        title="Point of Sale (POS) Kasir Pintar"
        description="Kasir POS cepat dengan QRIS, multi-payment, shift kasir, cetak struk otomatis, dan rekap penjualan harian untuk bisnis F&B."
        path={ROUTES.POS}
      />
      <PosHero />

      <MarketingFeatureGrid
        tag="FITUR UNGGULAN POS"
        title="Semua yang Anda Butuhkan untuk Kasir Modern"
        description="Dirancang khusus untuk bisnis F&B dan Retail Indonesia — lengkap, cepat, dan bisa langsung dipakai."
        features={FEATURES}
      />

      <MarketingHowItWorks
        title="3 Langkah Mudah Transaksi di Kasir"
        steps={HOW_IT_WORKS}
        showConnector
      />

      <MarketingTestimonials
        title="Kata Mereka yang Sudah Pakai"
        testimonials={TESTIMONIALS}
      />

      <MarketingCtaBanner
        tag="Siap Mulai?"
        title="Coba Kasir POS TERATUR Gratis Sekarang"
        description="14 hari uji coba penuh tanpa kartu kredit. Setup dalam 15 menit, langsung bisa melayani pelanggan."
        showLoginLink
      />
    </PublicLayout>
  );
};
