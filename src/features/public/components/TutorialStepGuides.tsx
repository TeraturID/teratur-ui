import React from "react";
import { STEP_GUIDES } from "@/features/public/data/tutorialData";

export const TutorialStepGuides: React.FC = () => {
  return (
    <section className="max-w-6xl mx-auto space-y-8">
      <div className="text-center space-y-2" data-reveal>
        <span className="text-[10px] sm:text-xs font-bold text-[#84C163] uppercase tracking-wider bg-[#84C163]/10 px-3 py-1 rounded-full">
          WORKFLOW CEPAT
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          4 Langkah Cepat Menuju Operasional Bebas Pusing
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
          Ikuti alur praktis ini agar seluruh sistem kasir dan inventaris Anda
          langsung terhubung siap pakai.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {STEP_GUIDES.map((item) => (
          <div
            key={item.step}
            data-reveal
            data-reveal-delay={String((Number(item.step) - 1) * 70)}
            className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-xs transition-[translate,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-md hover:border-[#84C163]/40 flex flex-col justify-between group"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-black text-slate-300 group-hover:text-[#84C163] transition-colors">
                  {item.step}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                  {item.highlight}
                </span>
              </div>
              <h3 className="text-sm sm:text-base font-bold text-slate-900">
                {item.title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
