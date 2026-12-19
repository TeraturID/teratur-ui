import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import {
  AUDIENCE_ITEMS,
  AUDIENCE_STATS,
} from "@/features/public/data/audienceData";
import { buildUnsplashSrcSet } from "@/shared/lib/image";

export const AudienceShowcase: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="public-section bg-[#f7f6f5]">
      <div className="public-container">
        <div
          className="grid gap-6 lg:grid-cols-12 lg:items-end"
          data-reveal="fade-up"
        >
          <div className="lg:col-span-7">
            <span className="public-eyebrow text-[#006aff]">
              Untuk siapa Teratur.Id
            </span>
            <h2 className="public-h2 mt-4 max-w-3xl">
              Satu sistem untuk setiap jenis bisnis F&amp;B.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="public-lead">
              Dari kedai kopi hingga restoran multi-cabang, alur kerja yang
              sama membantu tim Anda tetap cepat, akurat, dan terukur.
            </p>
            <Link to="/#pricing" className="site-link mt-4">
              Lihat paket yang sesuai
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div
          className="mt-10 flex flex-col gap-3 lg:h-[31rem] lg:flex-row"
          data-reveal="fade-up"
          data-reveal-delay="100"
        >
          {AUDIENCE_ITEMS.map((item, index) => {
            const active = activeIndex === index;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveIndex(index)}
                className={`audience-panel group relative overflow-hidden rounded-[1.75rem] bg-[#030303] text-left text-white transition-[transform,flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  active
                    ? "min-h-[25rem] lg:min-h-0"
                    : "min-h-[5.5rem] lg:min-h-0"
                }`}
                style={{ flexGrow: active ? 2.7 : 1, flexBasis: 0 }}
              >
                <img
                  src={item.image}
                  srcSet={buildUnsplashSrcSet(item.image, [480, 720, 960])}
                  sizes="(min-width: 1024px) 45vw, 92vw"
                  width={960}
                  height={640}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className={`audience-image absolute inset-0 h-full w-full object-cover transition-[transform,opacity] duration-500 ease-out motion-reduce:transition-none ${
                    active
                      ? "scale-100 opacity-65"
                      : "scale-105 opacity-35 group-hover:opacity-50"
                  }`}
                />
                <span
                  className={`absolute inset-0 bg-linear-to-t transition-opacity duration-500 motion-reduce:transition-none ${
                    active
                      ? "from-[#030303] via-[#030303]/45 to-transparent"
                      : "from-[#030303]/90 via-[#030303]/30 to-transparent"
                  }`}
                />

                <span className="absolute left-5 top-5 inline-flex items-center gap-2 font-mono text-[0.66rem] tracking-[0.12em] text-white/65 sm:left-6 sm:top-6">
                  0{index + 1}
                </span>

                <span className="absolute inset-x-0 bottom-0 block p-5 sm:p-6">
                  <span
                    className={`block font-display font-medium leading-none tracking-[-0.04em] transition-opacity duration-300 motion-reduce:transition-none ${
                      active
                        ? "text-[2rem] sm:text-[2.5rem]"
                        : "text-[1.15rem] sm:text-[1.25rem] lg:whitespace-nowrap"
                    }`}
                  >
                    {item.title}
                  </span>

                  <span
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ${
                      active
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <span className="block overflow-hidden">
                      <span className="mt-2.5 block max-w-md text-[0.83rem] leading-relaxed text-white/70">
                        {item.description}
                      </span>
                      <span className="mt-4 flex flex-wrap gap-2">
                        {item.features.map((feature) => (
                          <span
                            key={feature}
                            className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[0.66rem] font-medium text-white/85 backdrop-blur"
                          >
                            {feature}
                          </span>
                        ))}
                      </span>
                    </span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-black/10 pt-8 lg:grid-cols-4 lg:gap-x-10">
          {AUDIENCE_STATS.map((stat, index) => (
            <div
              key={stat.label}
              data-reveal="fade-up"
              data-reveal-delay={String(index * 70)}
            >
              <p className="public-display text-[2.3rem] leading-none sm:text-[3rem]">
                {stat.value}
              </p>
              <p className="mt-2 text-[0.74rem] font-medium leading-snug text-[#737373]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
