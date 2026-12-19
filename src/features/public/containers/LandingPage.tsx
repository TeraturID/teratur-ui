import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { PublicLayout } from "@/app/layouts/PublicLayout";
import { Seo } from "@/shared/ui/Seo";
import { LandingHero } from "@/features/public/components/LandingHero";
import { FinancialReportSection } from "@/features/public/components/FinancialReportSection";
import { FeaturesShowcase } from "@/features/public/components/FeaturesSlider";
import { WorkflowSection } from "@/features/public/components/WorkflowSection";
import { PosSimulation } from "@/features/public/components/PosSimulation";
import { PricingSection } from "@/features/public/components/PricingSection";
import { FAQ } from "@/features/public/components/FAQ";
import { PreFooter } from "@/features/public/components/PreFooter";
import { CTASection } from "@/features/public/components/CTASection";
import { FloatingContactWidget } from "@/features/public/components/FloatingContactWidget";

export const LandingPage: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    AOS.init({
      duration: 500,
      once: true,
      easing: "ease-out-cubic",
      offset: 20,
    });
  }, []);

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace("#", "");
      const element = document.getElementById(targetId);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 150);
      }
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location]);

  return (
    <PublicLayout>
      <Seo
        title="Teratur.Id | POS, Smart Inventory & Laporan Keuangan F&B"
        description="Aplikasi kasir POS dan manajemen stok untuk bisnis F&B. Auto stock deduction, resep HPP, JIT, waste control, laporan keuangan, dan multi-outlet dalam satu platform."
        path="/"
      />
      <LandingHero />
      <FinancialReportSection />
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
