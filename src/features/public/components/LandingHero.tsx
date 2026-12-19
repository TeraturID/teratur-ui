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
        <div className="hero-primary-layer absolute inset-0 z-10 overflow-hidden">
          <LandingHeroPrimary />
        </div>
      </div>
    </section>
  );
};
