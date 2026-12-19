import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  CheckCircle2,
  BookOpen,
  ChevronRight,
} from "lucide-react";
import { PublicLayout } from "@/app/layouts/PublicLayout";
import { Seo } from "@/shared/ui/Seo";
import { ROUTES } from "@/shared/constants/routes";
import { VideoTutorialSection } from "@/features/public/components/VideoTutorialSection";
import { PreFooter } from "@/features/public/components/PreFooter";
import { CTASection } from "@/features/public/components/CTASection";
import { TutorialStepGuides } from "@/features/public/components/TutorialStepGuides";
import { TutorialModulesSection } from "@/features/public/components/TutorialModulesSection";

export const TutorialPage: React.FC = () => {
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
        title="Video Tutorial & Panduan Lengkap | Teratur.Id"
        description="Pelajari cara kerja sistem POS, manajemen stok bahan baku per gram, resep HPP otomatis, dan laporan laba rugi real-time di Teratur.Id."
        path={ROUTES.TUTORIAL}
      />

      <div className="pt-2 sm:pt-4 pb-12 sm:pb-16 space-y-12 sm:space-y-16">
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
          <span className="text-slate-800">Tutorial &amp; Video Panduan</span>
        </nav>

        <div
          className="text-center space-y-4 max-w-4xl mx-auto"
          data-aos="fade-up"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#84C163]/15 border border-[#84C163]/30 text-[#6ea64e] text-xs font-bold tracking-wide uppercase">
            <BookOpen className="w-3.5 h-3.5 text-[#84C163]" />
            <span>PUSAT PANDUAN &amp; VIDEO TUTORIAL</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Kuasai Penggunaan Teratur.Id <br className="hidden sm:block" />
            <span className="text-[#84C163]">Hanya dalam Hitungan Menit</span>
          </h1>

          <p className="text-xs sm:text-sm md:text-base text-slate-600 font-medium max-w-2xl mx-auto leading-relaxed">
            Panduan komprehensif berformat interaktif untuk membantu Anda dan
            tim kasir mengoperasikan POS, memotong stok bahan baku otomatis,
            mengelola resep HPP, serta menganalisis laporan bisnis F&amp;B.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-slate-700 pt-2">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#84C163]" />
              Video Interaktif 4 Bab
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#84C163]" />
              Cocok untuk Kasir &amp; Owner
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#84C163]" />
              Dukungan Tim Teknis 24/7
            </span>
          </div>
        </div>

        <VideoTutorialSection
          showSectionHeader={false}
          standalone={true}
          className="mt-2"
        />

        <TutorialStepGuides />
        <TutorialModulesSection />

        <PreFooter />
        <CTASection />
      </div>
    </PublicLayout>
  );
};
