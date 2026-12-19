import React from "react";
import { PublicLayout } from "@/app/layouts/PublicLayout";
import { Seo } from "@/shared/ui/Seo";
import { ROUTES } from "@/shared/constants/routes";
import { HARDWARE_ITEMS } from "@/features/public/data/hardwareItems";
import { HardwareHero } from "@/features/public/components/HardwareHero";
import { HardwareCard } from "@/features/public/components/HardwareCard";
import { HardwareBundleBanner } from "@/features/public/components/HardwareBundleBanner";

export const HardwarePage: React.FC = () => {
  return (
    <PublicLayout>
      <Seo
        title="Hardware POS & Perangkat Kasir"
        description="Printer thermal, stand tablet, barcode scanner, dan cash drawer yang terintegrasi plug and play dengan aplikasi kasir Teratur.Id."
        path={ROUTES.HARDWARE}
      />
      <HardwareHero />

      <section className="public-section bg-white">
        <div className="public-container">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {HARDWARE_ITEMS.map((item, index) => (
              <HardwareCard
                key={item.name}
                item={item}
                delay={(index % 2) * 90}
              />
            ))}
          </div>
        </div>
      </section>

      <HardwareBundleBanner />
    </PublicLayout>
  );
};
