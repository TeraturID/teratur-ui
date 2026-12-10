import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { UsersLayout } from "../../layouts";
import {
  CTASection,
  FAQ,
  PreFooter,
  PricingSection,
  Seo,
  // VideoTutorialSection,
} from "../../components";
import LandingHero from "./components/LandingHero";
import FeaturesSlider from "./components/FeaturesSlider";
import WorkflowSection from "./components/WorkflowSection";
import PosSimulation from "./components/PosSimulation";
import FinancialReportSection from "./components/FinancialReportSection";
// import TestimonialsSection from "./components/TestimonialsSection";
import FloatingContactWidget from "../../components/shared/FloatingContact";

const LandingPage: React.FC = () => {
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
    <UsersLayout>
      <Seo
        title="Teratur.Id | POS, Smart Inventory & Laporan Keuangan F&B"
        description="Aplikasi kasir POS dan manajemen stok untuk bisnis F&B. Auto stock deduction, resep HPP, JIT, waste control, laporan keuangan, dan multi-outlet dalam satu platform."
        path="/"
      />
      <LandingHero />
      <FinancialReportSection />
      {/* <VideoTutorialSection /> */}
      <FeaturesSlider />
      <WorkflowSection />
      <PosSimulation />
      <PricingSection />
      <FAQ />
      <PreFooter />
      <CTASection />
      <FloatingContactWidget />
    </UsersLayout>
  );
};

export default LandingPage;
