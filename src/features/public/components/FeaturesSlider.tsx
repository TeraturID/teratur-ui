import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { SHOWCASE_FEATURES } from "@/features/public/data/showcaseFeatures";
import { FeatureShowcaseVisual } from "./FeatureShowcaseVisual";

export const FeaturesShowcase: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const total = SHOWCASE_FEATURES.length;

  const handleTriggerKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowDown") nextIndex = (index + 1) % total;
    if (event.key === "ArrowUp") nextIndex = (index - 1 + total) % total;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = total - 1;
    if (nextIndex === null) return;

    event.preventDefault();
    triggerRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="master"
      aria-labelledby="showcase-title"
      className="public-section bg-white"
    >
      <div className="public-container">
        <div className="grid gap-y-8 lg:grid-cols-12 lg:gap-x-14 xl:gap-x-20">
          <div
            className="lg:col-span-5 lg:col-start-1 lg:row-start-1"
            data-reveal="fade-up"
          >
            <h2 id="showcase-title" className="public-h2 max-w-[13ch]">
              Kenali fitur yang bikin semuanya lebih teratur.
            </h2>
          </div>

          <div
            className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:self-center"
            data-reveal="fade-up"
            data-reveal-delay="80"
          >
            <FeatureShowcaseVisual
              features={SHOWCASE_FEATURES}
              activeIndex={activeIndex}
            />
          </div>

          <div
            className="lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:mt-9 xl:mt-10"
            data-reveal="fade-up"
            data-reveal-delay="120"
          >
            <div className="border-t border-[#0A0A0A]/10">
              {SHOWCASE_FEATURES.map((feature, index) => {
                const active = activeIndex === index;
                const triggerId = `showcase-trigger-${feature.id}`;
                const panelId = `showcase-panel-${feature.id}`;

                return (
                  <div
                    key={feature.id}
                    className={`group/item border-b border-l-2 border-[#0A0A0A]/10 transition-colors duration-200 motion-reduce:transition-none ${
                      active
                        ? "border-l-[#0066FF]"
                        : "border-l-transparent hover:border-l-[#E2E2E2]"
                    }`}
                  >
                    <h3>
                      <button
                        ref={(element) => {
                          triggerRefs.current[index] = element;
                        }}
                        id={triggerId}
                        type="button"
                        aria-expanded={active}
                        aria-controls={panelId}
                        onClick={() => setActiveIndex(index)}
                        onKeyDown={(event) =>
                          handleTriggerKeyDown(event, index)
                        }
                        className="group flex w-full items-center justify-between gap-6 rounded-[2px] py-5 pl-4 pr-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0066FF]"
                      >
                        <span
                          className={`font-display text-[clamp(1.22rem,1.75vw,1.55rem)] font-medium leading-[1.15] tracking-[-0.035em] transition-colors duration-200 motion-reduce:transition-none ${
                            active
                              ? "text-[#0A0A0A]"
                              : "text-[#525252] group-hover:text-[#0A0A0A]"
                          }`}
                        >
                          {feature.title}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`relative h-4 w-4 shrink-0 transition-colors duration-200 motion-reduce:transition-none ${
                            active
                              ? "text-[#0066FF]"
                              : "text-[#525252] group-hover:text-[#0A0A0A]"
                          }`}
                        >
                          <span className="absolute left-0 top-1/2 h-px w-4 -translate-y-1/2 bg-current" />
                          <span
                            className={`absolute left-1/2 top-0 h-4 w-px -translate-x-1/2 bg-current transition-transform duration-200 motion-reduce:transition-none ${
                              active ? "scale-y-0" : "scale-y-100"
                            }`}
                          />
                        </span>
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      hidden={!active}
                    >
                      {active && (
                        <div className="motion-enter pb-6 pl-4 pr-8 sm:pr-12">
                          <p className="max-w-[34rem] text-[0.88rem] leading-[1.7] text-[#525252]">
                            {feature.description}
                          </p>
                          <Link
                            to={feature.link.to}
                            className="site-link mt-3 text-[0.8rem]"
                          >
                            {feature.link.label}
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
