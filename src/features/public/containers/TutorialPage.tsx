import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, BookOpen, ChevronRight } from "lucide-react";
import { PublicLayout } from "@/app/layouts/PublicLayout";
import { Seo } from "@/shared/ui/Seo";
import { ROUTES } from "@/shared/constants/routes";
import { VideoTutorialSection } from "@/features/public/components/VideoTutorialSection";
import { PreFooter } from "@/features/public/components/PreFooter";
import { CTASection } from "@/features/public/components/CTASection";
import { TutorialStepGuides } from "@/features/public/components/TutorialStepGuides";
import { TutorialModulesSection } from "@/features/public/components/TutorialModulesSection";

const TUTORIAL_HIGHLIGHTS = [
  "Video Interaktif 4 Bab",
  "Cocok untuk Kasir & Owner",
  "Dukungan Tim Teknis 24/7",
];

export const TutorialPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <PublicLayout>
      <Seo
        title="Video Tutorial & Panduan Lengkap | Teratur.Id"
        description="Pelajari cara kerja sistem POS, manajemen stok bahan baku per gram, resep HPP otomatis, dan laporan laba rugi real-time di Teratur.Id."
        path={ROUTES.TUTORIAL}
      />

      <section className="relative overflow-hidden bg-[#030303] text-white">
        <div className="site-dot-grid pointer-events-none absolute inset-0 opacity-15" />
        <div className="pointer-events-none absolute -right-24 top-0 h-[30rem] w-[30rem] rounded-full bg-[#006aff]/25 blur-[130px]" />
        <div className="pointer-events-none absolute -left-24 top-[34rem] h-96 w-96 rounded-full bg-[#84c163]/10 blur-[130px]" />

        <div className="public-container relative pb-10 pt-[7.5rem] sm:pb-12 sm:pt-[8.5rem]">
          <nav
            className="flex items-center gap-2 text-[0.72rem] font-medium text-white/45"
            aria-label="Breadcrumb"
          >
            <Link
              to={ROUTES.LANDING}
              className="transition-colors hover:text-white"
            >
              Beranda
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-white/30" />
            <span className="text-white/85">Tutorial &amp; Video Panduan</span>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="motion-hero motion-hero-1 lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 public-eyebrow text-[#84c163]">
                <BookOpen className="h-3.5 w-3.5" />
                <span>Pusat Panduan &amp; Video Tutorial</span>
              </span>
              <h1 className="public-h1-page mt-5 max-w-3xl text-white">
                Kuasai Penggunaan Teratur.Id{" "}
                <span className="block text-[#84c163]">
                  Hanya dalam Hitungan Menit
                </span>
              </h1>
              <p className="mt-5 max-w-2xl text-[0.94rem] leading-relaxed text-white/65 sm:text-[1rem]">
                Panduan komprehensif berformat interaktif untuk membantu Anda
                dan tim kasir mengoperasikan POS, memotong stok bahan baku
                otomatis, mengelola resep HPP, serta menganalisis laporan bisnis
                F&amp;B.
              </p>
            </div>

            <div className="motion-hero motion-hero-2 lg:col-span-5 lg:justify-self-end">
              <div className="w-full rounded-[1.6rem] border border-white/10 bg-white/[0.04] p-3 backdrop-blur-sm sm:p-4 lg:min-w-[20rem]">
                {TUTORIAL_HIGHLIGHTS.map((highlight) => (
                  <div
                    key={highlight}
                    className="flex items-center gap-3 border-b border-white/10 px-2 py-3 last:border-b-0"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#84c163]" />
                    <span className="text-[0.82rem] font-medium text-white/80">
                      {highlight}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <VideoTutorialSection
          showSectionHeader={false}
          standalone={true}
          className="pb-16 sm:pb-20 lg:pb-24"
        />
      </section>

      <TutorialStepGuides />
      <TutorialModulesSection />
      <PreFooter />
      <CTASection />
    </PublicLayout>
  );
};
