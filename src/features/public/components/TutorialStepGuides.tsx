import React from "react";
import { STEP_GUIDES } from "@/features/public/data/tutorialData";

export const TutorialStepGuides: React.FC = () => {
  return (
    <section className="public-section bg-[#F6F6F6]">
      <div className="public-container">
        <div className="mb-10 max-w-3xl sm:mb-14" data-reveal="fade-up">
          <span className="public-eyebrow text-[#0066FF]">WORKFLOW CEPAT</span>
          <h2 className="public-h2 mt-4">
            4 Langkah Cepat Menuju Operasional Bebas Pusing
          </h2>
          <p className="public-lead mt-4">
            Ikuti alur praktis ini agar seluruh sistem kasir dan inventaris Anda
            langsung terhubung siap pakai.
          </p>
        </div>

        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {STEP_GUIDES.map((item, index) => (
            <article
              key={item.step}
              data-reveal="fade-up"
              data-reveal-delay={String(index * 80)}
              className="group border-t border-[#0A0A0A]/10 pt-6"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="public-display text-[2.6rem] leading-none text-[#0A0A0A]/20 transition-colors duration-500 group-hover:text-[#0066FF]">
                  {item.step}
                </span>
                <span className="mt-1 rounded-full border border-[#0A0A0A]/10 bg-white px-2.5 py-1 text-[0.62rem] font-semibold text-[#525252]">
                  {item.highlight}
                </span>
              </div>
              <h3 className="public-h4 mt-5 text-[1.18rem]">{item.title}</h3>
              <p className="mt-2.5 text-[0.83rem] leading-relaxed text-[#525252]">
                {item.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
