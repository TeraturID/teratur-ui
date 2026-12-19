import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { ChevronRight } from "lucide-react";
import { PublicLayout } from "@/app/layouts/PublicLayout";
import { Seo } from "@/shared/ui/Seo";
import { ROUTES } from "@/shared/constants/routes";
import { ContactInfoPanel } from "@/features/public/components/ContactInfoPanel";
import { ContactForm } from "@/features/public/components/ContactForm";

export const KontakPage: React.FC = () => {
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
        title="Kontak & Konsultasi Bisnis"
        description="Hubungi tim Teratur.Id untuk konsultasi POS, demo produk, dan pertanyaan seputar manajemen stok serta laporan keuangan bisnis Anda."
        path={ROUTES.KONTAK}
      />
      <div className="pt-2 sm:pt-4 pb-20 bg-slate-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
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
            <span className="text-slate-800">Kontak &amp; Konsultasi</span>
          </nav>

          <div
            className="text-center space-y-4 max-w-3xl mx-auto"
            data-aos="fade-up"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#84C163]/15 text-[#84C163] border border-[#84C163]/30 text-xs font-extrabold uppercase tracking-wider">
              💬 Layanan Pelanggan TERATUR
            </span>
            <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
              Ada Pertanyaan? Tim Kami Siap Membantu
            </h1>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Tim support &amp; konsultan bisnis kami siap merespons pertanyaan
              Anda dalam hitungan menit.
            </p>
          </div>

          <div
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
            data-aos="fade-up"
          >
            <ContactInfoPanel />
            <ContactForm />
          </div>
        </div>
      </div>
    </PublicLayout>
  );
};
