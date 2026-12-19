import React from "react";
import { CheckCircle2 } from "lucide-react";
import type { ShowcaseFeature } from "@/features/public/data/showcaseFeatures";
import { buildUnsplashSrcSet } from "@/shared/lib/image";

interface FeatureCarouselPanelProps {
  feature: ShowcaseFeature;
  activeIndex: number;
  total: number;
  onSelect: (index: number) => void;
}

const captionFor = (layout: string) =>
  layout === "layout-2"
    ? "Sync Kasir Offline & Online Secara Real Time"
    : "Dashboard Kontrol Selisih & Waste Outlet";

export const FeatureCarouselPanel: React.FC<FeatureCarouselPanelProps> = ({
  feature,
  activeIndex,
  total,
  onSelect,
}) => {
  return (
    <div
      id={`feature-panel-${activeIndex}`}
      role="tabpanel"
      aria-labelledby={`feature-tab-${activeIndex}`}
      className="motion-enter mt-7 grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
    >
      <div className="lg:col-span-7">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="site-pill site-pill-blue">
            {feature.badge.trim()}
          </span>
          {feature.outletCount && (
            <span className="text-[0.72rem] font-semibold text-[#737373]">
              {feature.outletCount}
            </span>
          )}
        </div>

        <h3 className="public-h3 mt-4">{feature.title}</h3>

        {feature.subtitle && (
          <p className="mt-3 max-w-2xl text-[0.9rem] leading-relaxed text-[#5f5f5f]">
            {feature.subtitle}
          </p>
        )}

        {feature.highlight && (
          <div className="mt-4 rounded-2xl border border-[#006aff]/15 bg-[#006aff]/[0.06] p-4 text-[0.8rem] leading-relaxed text-[#0055cc]">
            {feature.highlight}
          </div>
        )}

        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {feature.bullets.map((bullet) => (
            <li
              key={bullet}
              className="flex items-start gap-2.5 text-[0.84rem] font-medium leading-snug text-[#2b2b2b]"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#006aff]" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <p className="mt-6 border-l-2 border-[#84c163] pl-4 text-[0.88rem] leading-relaxed text-[#5f5f5f]">
          {feature.desc}
        </p>

        <div className="mt-6 flex items-center justify-between gap-4">
          <span className="font-mono text-[0.68rem] tracking-[0.12em] text-black/35">
            0{activeIndex + 1} / 0{total}
          </span>
          <div className="flex items-center gap-1.5">
            {Array.from({ length: total }, (_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Tampilkan fitur ${index + 1}`}
                onClick={() => onSelect(index)}
                className={`h-1.5 rounded-full transition-colors duration-300 ${
                  activeIndex === index
                    ? "w-7 bg-[#006aff]"
                    : "w-1.5 bg-black/20 hover:bg-black/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="lg:col-span-5">
        <div className="site-image-frame aspect-[5/6] w-full shadow-[0_24px_60px_rgba(0,0,0,0.12)]">
          <img
            key={feature.id}
            src={feature.image}
            srcSet={buildUnsplashSrcSet(feature.image, [420, 640, 900])}
            sizes="(min-width: 1024px) 34vw, 90vw"
            width={900}
            height={1080}
            alt={feature.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover motion-enter"
          />
          <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2.5 rounded-xl bg-[#030303]/80 px-3.5 py-2.5 text-[0.7rem] font-semibold leading-snug text-white backdrop-blur-md">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#84c163]" />
            {captionFor(feature.layout)}
          </div>
        </div>
      </div>
    </div>
  );
};
