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

      <div className="bg-slate-50 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 pt-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {METRICS.map((m, i) => (
              <div
                key={i}
                data-reveal
                data-reveal-delay={String(i * 55)}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm text-center transition-[translate,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-[#84C163]/30 hover:shadow-md"
              >
                <p className={`text-3xl sm:text-4xl font-black ${m.color} mb-1`}>
                  {m.value}
                </p>
                <p className="text-xs text-slate-500 font-medium leading-snug">
                  {m.label}
                </p>
              </div>
            ))}
          </div>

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
        </div>
      </div>
    </PublicLayout>
  );
};
