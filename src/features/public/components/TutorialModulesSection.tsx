import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Headphones } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";
import { TUTORIAL_MODULES } from "@/features/public/data/tutorialData";

export const TutorialModulesSection: React.FC = () => {
  return (
    <section className="max-w-6xl mx-auto bg-linear-to-br from-slate-900 via-neutral-900 to-slate-950 text-white rounded-3xl p-6 sm:p-10 lg:p-12 shadow-xl">
      <div
        className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-8 border-b border-white/10 pb-6"
        data-reveal
      >
        <div className="space-y-2">
          <span className="text-[10px] font-bold text-[#84C163] tracking-widest uppercase bg-[#84C163]/15 px-2.5 py-1 rounded">
            KURIKULUM SISTEM TERATUR
          </span>
          <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight">
            Topik Pelatihan Utama untuk Tim Anda
          </h3>
        </div>
        <Link
          to={ROUTES.BANTUAN}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#84C163] hover:text-[#72ad52] transition-colors"
        >
          <span>Lihat Dokumentasi &amp; Tanya Jawab</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {TUTORIAL_MODULES.map((mod, idx) => {
          const IconComp = mod.icon;
          return (
            <div
              key={idx}
              data-reveal
              data-reveal-delay={String((idx % 2) * 70)}
              className="bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-5 flex items-start gap-4 transition-[background-color,border-color,translate] duration-300 ease-out hover:-translate-y-0.5 hover:bg-white/[0.08] hover:border-[#84C163]/30"
            >
              <div className="w-10 h-10 rounded-xl bg-[#84C163]/20 text-[#84C163] flex items-center justify-center shrink-0">
                <IconComp className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-white">{mod.title}</h4>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  {mod.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
            <Headphones className="w-4 h-4" />
          </div>
          <p className="text-xs text-neutral-300 font-medium">
            Butuh panduan tatap muka langsung atau pelatihan staf outlet Anda?
          </p>
        </div>
        <Link
          to={ROUTES.KONTAK}
          className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-[#84C163] hover:bg-[#72ad52] text-white font-bold text-xs transition-colors text-center shadow-md shadow-[#84C163]/20"
        >
          Jadwalkan Demo &amp; Pelatihan
        </Link>
      </div>
    </section>
  );
};
