import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { ChevronRight } from "lucide-react";
import { PublicLayout } from "@/app/layouts/PublicLayout";
import { Seo } from "@/shared/ui/Seo";
import { ROUTES } from "@/shared/constants/routes";
import { BantuanHeader } from "@/features/public/components/BantuanHeader";
import { BantuanCategoryCards } from "@/features/public/components/BantuanCategoryCards";
import { FaqAccordion } from "@/features/public/components/FaqAccordion";

export const BantuanPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    AOS.init({
      duration: 500,
      once: true,
      easing: "ease-out-cubic",
      offset: 20,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <PublicLayout>
      <Seo
        title="Pusat Bantuan & FAQ"
        description="Panduan penggunaan Teratur.Id, solusi kendala kasir, stok, QRIS, hardware, dan pertanyaan umum seputar aplikasi POS serta inventory."
        path={ROUTES.BANTUAN}
      />
      <div className="pt-2 sm:pt-4 pb-20 bg-slate-50 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <nav
            className="flex items-center gap-2 text-xs font-semibold text-slate-500 max-w-6xl mx-auto"
            aria-label="Breadcrumb"
          >
            <Link
              to={ROUTES.LANDING}
              className="hover:text-[#84C163] transition-colors"
            >
              Beranda
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-800">Pusat Bantuan &amp; FAQ</span>
          </nav>

          <BantuanHeader
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />

          <BantuanCategoryCards />

          <FaqAccordion searchTerm={searchTerm} />

          <div
            className="bg-gradient-to-r from-slate-900 via-slate-800 to-[#1E293B] rounded-3xl p-8 text-white text-center space-y-4 border border-slate-700 shadow-xl"
            data-aos="fade-up"
          >
            <h3 className="text-2xl font-black">
              Masih Punya Pertanyaan Lain?
            </h3>
            <p className="text-sm text-slate-300 max-w-lg mx-auto">
              Tim spesialis bantuan pelanggan kami siap mendampingi Anda kapan
              saja.
            </p>
            <Link
              to={ROUTES.KONTAK}
              className="inline-block bg-[#84C163] hover:bg-[#72ad52] text-white font-extrabold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition shadow-lg shadow-[#84C163]/30"
            >
              Hubungi Tim Customer Support
            </Link>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
};
