import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight } from "lucide-react";
import { PublicLayout } from "@/app/layouts/PublicLayout";
import { Seo } from "@/shared/ui/Seo";
import { ROUTES } from "@/shared/constants/routes";
import { BantuanHeader } from "@/features/public/components/BantuanHeader";
import { BantuanCategoryCards } from "@/features/public/components/BantuanCategoryCards";
import { FaqAccordion } from "@/features/public/components/FaqAccordion";

export const BantuanPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <PublicLayout>
      <Seo
        title="Pusat Bantuan & FAQ"
        description="Panduan penggunaan Teratur.Id, solusi kendala kasir, stok, QRIS, hardware, dan pertanyaan umum seputar aplikasi POS serta inventory."
        path={ROUTES.BANTUAN}
      />

      <section className="relative overflow-hidden bg-[#f7f6f5] pb-12 pt-[7.5rem] sm:pb-16 sm:pt-[8.5rem]">
        <div className="site-dot-grid pointer-events-none absolute inset-0 opacity-40" />
        <div className="public-container relative">
          <nav
            className="flex items-center gap-2 text-[0.72rem] font-medium text-[#737373]"
            aria-label="Breadcrumb"
          >
            <Link
              to={ROUTES.LANDING}
              className="transition-colors hover:text-[#006aff]"
            >
              Beranda
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-black/25" />
            <span className="text-[#030303]">Pusat Bantuan &amp; FAQ</span>
          </nav>

          <BantuanHeader
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />
        </div>
      </section>

      <section className="bg-white pb-[clamp(4rem,7vw,7rem)] pt-10 sm:pt-14">
        <div className="public-container">
          <div className="mx-auto max-w-5xl">
            <BantuanCategoryCards />

            <div className="mt-10 sm:mt-14">
              <FaqAccordion searchTerm={searchTerm} />
            </div>

            <div
              className="relative mt-10 overflow-hidden rounded-[2rem] bg-[#030303] p-8 text-center text-white sm:mt-14 sm:p-12"
              data-reveal="fade-up"
            >
              <div className="site-dot-grid pointer-events-none absolute inset-0 opacity-15" />
              <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[#006aff]/30 blur-[90px]" />
              <div className="relative">
                <span className="public-eyebrow text-[#84c163]">
                  Tim Customer Support
                </span>
                <h2 className="public-h3 mt-3 text-white">
                  Masih Punya Pertanyaan Lain?
                </h2>
                <p className="mx-auto mt-3 max-w-lg text-[0.86rem] leading-relaxed text-white/60">
                  Tim spesialis bantuan pelanggan kami siap mendampingi Anda
                  kapan saja.
                </p>
                <Link
                  to={ROUTES.KONTAK}
                  className="btn-site btn-site-green mt-7"
                >
                  Hubungi Tim Customer Support
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};
