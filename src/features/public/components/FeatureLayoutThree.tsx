import React from "react";
import { CheckCircle2 } from "lucide-react";
import type { ShowcaseFeature } from "@/features/public/data/showcaseFeatures";

interface FeatureLayoutThreeProps {
  feature: ShowcaseFeature;
}

export const FeatureLayoutThree: React.FC<FeatureLayoutThreeProps> = ({
  feature,
}) => {
  return (
    <section className={`py-10 sm:py-10 ${feature.bandBg} rounded-3xl`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8 sm:gap-10">
        <div
          className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-7"
          data-reveal="fade-up"
        >
          <div>
            <div className="flex flex-wrap items-center gap-2.5 mb-2">
              <span className="inline-block rounded-full bg-[#84C163]/15 px-3.5 py-1 text-md font-bold text-[#4d8231]">
                • {feature.badge}
              </span>
              <span className="text-xs font-semibold text-slate-400">
                {feature.outletCount}
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
              {feature.title}
            </h3>
            <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
              {feature.subtitle}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div
            className="lg:col-span-5 flex flex-col justify-center"
            data-reveal="fade-right"
            data-reveal-delay="100"
          >
            <ul className="space-y-4">
              {feature.bullets.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm sm:text-base text-slate-700 font-semibold border-b border-slate-100 pb-3.5 last:border-b-0 last:pb-0"
                >
                  <CheckCircle2 className="w-5 h-5 shrink-0 text-[#84C163] mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="lg:col-span-7"
            data-reveal="fade-left"
            data-reveal-delay="150"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl sm:rounded-3xl bg-slate-100">
              <img
                src={feature.image}
                alt={feature.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute bottom-4 left-4 rounded-xl bg-slate-900/80 backdrop-blur-md px-3.5 py-2 text-xs font-semibold text-white">
                Dashboard Kontrol Selisih &amp; Waste Outlet
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
