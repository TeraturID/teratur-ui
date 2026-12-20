import React from "react";
import { PublicLayout } from "@/app/layouts/PublicLayout";
import { Seo } from "@/shared/ui/Seo";
import { ROUTES } from "@/shared/constants/routes";
import { InventarisHero } from "@/features/public/components/InventarisHero";
import { MarketingFeatureGrid } from "@/features/public/components/MarketingFeatureGrid";
import { MarketingHowItWorks } from "@/features/public/components/MarketingHowItWorks";
import { MarketingTestimonials } from "@/features/public/components/MarketingTestimonials";
import { MarketingCtaBanner } from "@/features/public/components/MarketingCtaBanner";
import {
  FEATURES,
  HOW_IT_WORKS,
  TESTIMONIALS,
} from "@/features/public/data/inventarisPageData";

export const InventarisPage: React.FC = () => {
  return (
    <PublicLayout>
      <Seo
        title="Manajemen Inventaris & Auto Stock"
        description="Kelola stok bahan baku, resep HPP, re-order point, stock opname, waste control, dan multi-supplier dengan Teratur.Id."
        path={ROUTES.INVENTARIS}
      />
      <InventarisHero />

      <MarketingFeatureGrid
        tag="FITUR MANAJEMEN STOK"
        title="Kendali Penuh atas Setiap Gram Bahan Baku"
        description="Dari level bahan mentah hingga laporan waste — semua termonitor dalam satu sistem yang terhubung dengan kasir."
        features={FEATURES}
      />

      <MarketingHowItWorks
        title="3 Langkah Kelola Stok Secara Otomatis"
        steps={HOW_IT_WORKS}
      />

      <MarketingTestimonials
        title="Cerita Sukses dari Pelanggan"
        testimonials={TESTIMONIALS}
      />

      <MarketingCtaBanner
        tag="Siap Kendalikan Stok Anda?"
        title="Mulai Manajemen Inventaris Cerdas Hari Ini"
        description="14 hari gratis tanpa kartu kredit. Import data stok dari Excel, langsung terhubung ke kasir POS."
      />
    </PublicLayout>
  );
};
