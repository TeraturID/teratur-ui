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
  METRICS,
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

      <section className="border-b border-black/10 bg-white pb-12 pt-10 sm:pb-16 sm:pt-14">
        <div className="public-container grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
          {METRICS.map((metric, index) => (
            <div
              key={metric.label}
              data-reveal="fade-up"
              data-reveal-delay={String(index * 70)}
              className="border-t border-black/10 pt-5"
            >
              <p className="public-display text-[2.4rem] leading-none sm:text-[3rem]">
                {metric.value}
              </p>
              <p className="mt-2.5 max-w-[10rem] text-[0.74rem] font-medium leading-snug text-[#737373]">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </section>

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
