import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { SHOWCASE_FEATURES } from "@/features/public/data/showcaseFeatures";
import { FeatureCarouselPanel } from "./FeatureCarouselPanel";
import { usePageVisible } from "@/shared/hooks/usePageVisible";

const AUTO_ADVANCE_MS = 6500;
const total = SHOWCASE_FEATURES.length;

export const FeaturesShowcase: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const pageVisible = usePageVisible();
  const rootRef = useRef<HTMLDivElement>(null);
  const isPaused = userPaused || isHovering || !isInView || !pageVisible;
  const activeFeature = SHOWCASE_FEATURES[activeIndex];

  useEffect(() => {
    if (isPaused) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.classList.contains("low-end-device")
    ) {
      return;
    }
    const timer = window.setTimeout(() => {
      setActiveIndex((previous) => (previous + 1) % total);
    }, AUTO_ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, isPaused]);

  useEffect(() => {
    const element = rootRef.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => setIsInView(Boolean(entries[0]?.isIntersecting)),
      { threshold: 0.08 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const goToPrevious = () =>
    setActiveIndex((previous) => (previous - 1 + total) % total);
  const goToNext = () =>
    setActiveIndex((previous) => (previous + 1) % total);

  return (
    <div id="master" ref={rootRef} className="scroll-mt-24 bg-white">
      <div className="public-container pb-10 pt-[clamp(4rem,7.5vw,7.5rem)]">
        <div
          className="grid gap-6 lg:grid-cols-12 lg:items-end"
          data-reveal="fade-up"
        >
          <div className="lg:col-span-7">
            <span className="public-eyebrow text-[#006aff]">
              FITUR UNGGULAN TERATUR.ID
            </span>
            <h2 className="public-h2 mt-4 max-w-3xl">
              Kenali fitur yang bikin semuanya lebih teratur.
            </h2>
          </div>
          <p className="public-lead lg:col-span-5">
            Solusi lengkap pengelolaan stok, HPP, &amp; keuangan outlet Anda
            secara terstruktur tanpa proses manual yang rumit.
          </p>
        </div>
      </div>

      <div className="public-container pb-[clamp(4rem,7.5vw,7.5rem)]">
        <div
          className="rounded-[2rem] bg-[#f7f6f5] p-4 sm:p-6 lg:p-8"
          data-reveal="fade-up"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          <div className="flex flex-col gap-4 border-b border-black/10 pb-5 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Fitur unggulan Teratur.Id"
              className="flex flex-wrap items-center gap-2"
            >
              {SHOWCASE_FEATURES.map((feature, index) => {
                const selected = activeIndex === index;
                return (
                  <button
                    key={feature.id}
                    id={`feature-tab-${index}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`feature-panel-${index}`}
                    onClick={() => setActiveIndex(index)}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[0.78rem] font-semibold transition-[background-color,color] duration-300 ${
                      selected
                        ? "bg-[#030303] text-white"
                        : "text-[#5f5f5f] hover:bg-black/5 hover:text-[#030303]"
                    }`}
                  >
                    <span
                      className={`font-mono text-[0.62rem] ${
                        selected ? "text-[#84c163]" : "text-black/35"
                      }`}
                    >
                      0{index + 1}
                    </span>
                    {feature.title}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setUserPaused((previous) => !previous)}
                aria-label={
                  userPaused ? "Lanjutkan rotasi fitur" : "Jeda rotasi fitur"
                }
                className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white text-[#030303] transition-colors hover:bg-[#030303] hover:text-white"
              >
                {userPaused ? (
                  <Play className="h-3.5 w-3.5" />
                ) : (
                  <Pause className="h-3.5 w-3.5" />
                )}
              </button>
              <button
                type="button"
                onClick={goToPrevious}
                aria-label="Fitur sebelumnya"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white text-[#030303] transition-colors hover:bg-[#030303] hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={goToNext}
                aria-label="Fitur berikutnya"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white text-[#030303] transition-colors hover:bg-[#030303] hover:text-white"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="mt-4 h-[2px] w-full overflow-hidden bg-black/10">
            <span
              key={`${activeIndex}-${isPaused}`}
              className="feature-progress block h-full bg-[#006aff]"
              style={{ animationPlayState: isPaused ? "paused" : "running" }}
            />
          </div>

          <FeatureCarouselPanel
            feature={activeFeature}
            activeIndex={activeIndex}
            total={total}
            onSelect={setActiveIndex}
          />
        </div>
      </div>
    </div>
  );
};
