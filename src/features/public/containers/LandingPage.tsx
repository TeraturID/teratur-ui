import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { PublicLayout } from "@/app/layouts/PublicLayout";
import { Seo } from "@/shared/ui/Seo";
import { LandingHero } from "@/features/public/components/LandingHero";
import { SiteMarquee } from "@/features/public/components/SiteMarquee";
import { FinancialReportSection } from "@/features/public/components/FinancialReportSection";
import { AudienceShowcase } from "@/features/public/components/AudienceShowcase";
import { FeaturesShowcase } from "@/features/public/components/FeaturesSlider";
import { WorkflowSection } from "@/features/public/components/WorkflowSection";
import { PosSimulation } from "@/features/public/components/PosSimulation";
import { PricingSection } from "@/features/public/components/PricingSection";
import { FAQ } from "@/features/public/components/FAQ";
import { PreFooter } from "@/features/public/components/PreFooter";
import { CTASection } from "@/features/public/components/CTASection";
import { FloatingContactWidget } from "@/features/public/components/FloatingContactWidget";
import { getScrollBehavior } from "@/shared/lib/scroll";

export const LandingPage: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const targetId = hash.replace("#", "");
    const element = document.getElementById(targetId);
    if (!element) return;
    const timer = window.setTimeout(() => {
      element.scrollIntoView({ behavior: getScrollBehavior() });
    }, 150);
    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  return (
    <PublicLayout>
      <Seo
        title="Teratur.Id | POS, Smart Inventory & Laporan Keuangan F&B"
        description="Aplikasi kasir POS dan manajemen stok untuk bisnis F&B. Auto stock deduction, resep HPP, JIT, waste control, laporan keuangan, dan multi-outlet dalam satu platform."
        path="/"
      />
      <LandingHero />
      <div className="overflow-hidden border-y border-white/10 bg-[#030303] py-4 text-white">
        <SiteMarquee />
      </div>
      <FinancialReportSection />
      <AudienceShowcase />
      <FeaturesShowcase />
      <WorkflowSection />
      <PosSimulation />
      <PricingSection />
      <FAQ />
      <PreFooter />
      <CTASection />
      <FloatingContactWidget />
    </PublicLayout>
  );
};
