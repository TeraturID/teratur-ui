import React, { lazy } from "react";
import { useLocation } from "react-router-dom";
import { PublicLayout } from "@/app/layouts/PublicLayout";
import { Seo } from "@/shared/ui/Seo";
import { DeferredSection } from "@/shared/ui/DeferredSection";
import { LandingHero } from "@/features/public/components/LandingHero";
import { SiteMarquee } from "@/features/public/components/SiteMarquee";
import { FloatingContactWidget } from "@/features/public/components/FloatingContactWidget";

const FinancialReportSection = lazy(() =>
  import("@/features/public/components/FinancialReportSection").then(
    (module) => ({ default: module.FinancialReportSection }),
  ),
);
const AudienceShowcase = lazy(() =>
  import("@/features/public/components/AudienceShowcase").then((module) => ({
    default: module.AudienceShowcase,
  })),
);
const FeaturesShowcase = lazy(() =>
  import("@/features/public/components/FeaturesSlider").then((module) => ({
    default: module.FeaturesShowcase,
  })),
);
const WorkflowSection = lazy(() =>
  import("@/features/public/components/WorkflowSection").then((module) => ({
    default: module.WorkflowSection,
  })),
);
const PricingSection = lazy(() =>
  import("@/features/public/components/PricingSection").then((module) => ({
    default: module.PricingSection,
  })),
);
const FAQ = lazy(() =>
  import("@/features/public/components/FAQ").then((module) => ({
    default: module.FAQ,
  })),
);
const PreFooter = lazy(() =>
  import("@/features/public/components/PreFooter").then((module) => ({
    default: module.PreFooter,
  })),
);
const CTASection = lazy(() =>
  import("@/features/public/components/CTASection").then((module) => ({
    default: module.CTASection,
  })),
);

const SECTION_ORDER = [
  "laporan",
  null,
  "master",
  "inventory",
  "pricing",
  "faq",
  "tentang",
  "demo",
] as const;

const getHashId = (hash: string) => {
  const raw = hash.replace(/^#/, "");
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
};

export const LandingPage: React.FC = () => {
  const { hash } = useLocation();
  const anchorIndex = SECTION_ORDER.indexOf(
    getHashId(hash) as (typeof SECTION_ORDER)[number],
  );
  const eagerThrough = (index: number) =>
    anchorIndex >= 0 && index <= anchorIndex;

  return (
    <PublicLayout>
      <Seo
        title="Teratur.Id | POS, Smart Inventory & Laporan Keuangan F&B"
        description="Aplikasi kasir POS dan manajemen stok untuk bisnis F&B. Auto stock deduction, resep HPP, JIT, waste control, laporan keuangan, dan multi-outlet dalam satu platform."
        path="/"
      />
      <LandingHero />
      <div className="overflow-hidden border-y border-white/10 bg-[#0A0A0A] py-4 text-white">
        <SiteMarquee />
      </div>
      <DeferredSection
        id="laporan"
        eager={eagerThrough(0)}
        minHeight="clamp(52rem, 78vw, 58rem)"
        placeholderClassName="bg-white"
      >
        <FinancialReportSection />
      </DeferredSection>
      <DeferredSection
        eager={eagerThrough(1)}
        minHeight="clamp(64rem, 110vw, 72rem)"
        placeholderClassName="bg-[#F6F6F6]"
      >
        <AudienceShowcase />
      </DeferredSection>
      <DeferredSection
        id="master"
        eager={eagerThrough(2)}
        minHeight="clamp(48rem, 74vw, 54rem)"
        placeholderClassName="bg-white"
      >
        <FeaturesShowcase />
      </DeferredSection>
      <DeferredSection
        id="inventory"
        eager={eagerThrough(3)}
        minHeight="clamp(56rem, 96vw, 60rem)"
        placeholderClassName="bg-[#F6F6F6]"
      >
        <WorkflowSection />
      </DeferredSection>
      {/* <PosSimulation /> */}
      <DeferredSection
        id="pricing"
        eager={eagerThrough(4)}
        minHeight="clamp(66rem, 104vw, 74rem)"
        placeholderClassName="bg-white"
      >
        <PricingSection />
      </DeferredSection>
      <DeferredSection
        id="faq"
        eager={eagerThrough(5)}
        minHeight="clamp(46rem, 76vw, 52rem)"
        placeholderClassName="bg-[#F6F6F6]"
      >
        <FAQ />
      </DeferredSection>
      <DeferredSection
        id="tentang"
        eager={eagerThrough(6)}
        minHeight="clamp(44rem, 72vw, 50rem)"
        placeholderClassName="bg-white"
      >
        <PreFooter sectionId={null} />
      </DeferredSection>
      <DeferredSection
        id="demo"
        eager={eagerThrough(7)}
        minHeight="clamp(24rem, 40vw, 30rem)"
        placeholderClassName="bg-[#0066FF]"
      >
        <CTASection sectionId={null} />
      </DeferredSection>
      <FloatingContactWidget />
    </PublicLayout>
  );
};
