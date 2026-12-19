import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Headphones } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";
import { TUTORIAL_MODULES } from "@/features/public/data/tutorialData";

export const TutorialModulesSection: React.FC = () => {
  return (
    <section className="public-section bg-white">
      <div className="public-container">
        <div
          className="relative overflow-hidden rounded-[2rem] bg-[#030303] p-6 text-white sm:p-10 lg:p-12"
          data-reveal="fade-up"
        >
          <div className="site-dot-grid pointer-events-none absolute inset-0 opacity-15" />
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[#006aff]/25 blur-[100px]" />

          <div className="relative flex flex-col gap-5 border-b border-white/10 pb-7 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="public-eyebrow text-[#84c163]">
                Kurikulum Sistem Teratur
              </span>
              <h2 className="public-h2 mt-3 max-w-2xl text-white">
                Topik Pelatihan Utama untuk Tim Anda
              </h2>
            </div>
            <Link
              to={ROUTES.BANTUAN}
              className="site-link shrink-0 text-[#84c163] hover:text-white"
            >
              <span>Lihat Dokumentasi &amp; Tanya Jawab</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="relative mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
            {TUTORIAL_MODULES.map((mod, index) => {
              const IconComp = mod.icon;
              return (
                <div
                  key={mod.title}
                  data-reveal="fade-up"
                  data-reveal-delay={String((index % 2) * 80)}
                  className="flex items-start gap-4 rounded-[1.4rem] border border-white/10 bg-white/[0.04] p-5 transition-[background-color,border-color,transform] duration-500 hover:-translate-y-0.5 hover:border-[#84c163]/30 hover:bg-white/[0.07] sm:p-6"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#84c163]/15 text-[#84c163]">
                    <IconComp className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-[0.95rem] font-semibold leading-snug text-white">
                      {mod.title}
                    </span>
                    <span className="mt-1.5 block text-[0.82rem] leading-relaxed text-white/55">
                      {mod.desc}
                    </span>
                  </span>
                </div>
              );
            })}
          </div>

          <div className="relative mt-8 flex flex-col items-start justify-between gap-5 border-t border-white/10 pt-7 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-[#84c163]">
                <Headphones className="h-4 w-4" />
              </span>
              <p className="max-w-md text-[0.82rem] leading-snug text-white/65">
                Butuh panduan tatap muka langsung atau pelatihan staf outlet
                Anda?
              </p>
            </div>
            <Link
              to={ROUTES.KONTAK}
              className="btn-site btn-site-green btn-site-sm shrink-0"
            >
              Jadwalkan Demo &amp; Pelatihan
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
