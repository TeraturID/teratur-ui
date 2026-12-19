import React, { useRef } from "react";
import { useScrollProgress } from "@/shared/hooks/useScrollProgress";
import { LandingHeroPrimary } from "./LandingHeroPrimary";
import { LandingHeroSecondary } from "./LandingHeroSecondary";

export const LandingHero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollProgress(sectionRef);

  return (
    <section
      ref={sectionRef}
      className="hero-scroll"
      aria-label="Teratur.Id — POS, Smart Inventory & Laporan Keuangan"
    >
      <div className="hero-sticky">
        <LandingHeroSecondary />
        <div
          className="hero-primary-layer absolute inset-0 z-10 overflow-hidden"
          style={{
            clipPath:
              "inset(0px round calc(var(--scroll-progress, 0) * 2.5rem))",
            transform:
              "translate3d(0, calc(var(--scroll-progress, 0) * -7svh), 0) scale(calc(1 - var(--scroll-progress, 0) * 0.12))",
            opacity: "calc(1 - var(--scroll-progress, 0) * 1.05)",
            willChange: "transform, clip-path, opacity",
          }}
        >
          <LandingHeroPrimary />
        </div>
      </div>
    </section>
  );
};
