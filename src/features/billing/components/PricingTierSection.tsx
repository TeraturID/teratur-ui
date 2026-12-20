import React from "react";
import { PLAN_TIERS } from "@/features/billing/data/billingPlans";
import { PricingPlanCard } from "@/features/billing/components/PricingPlanCard";

interface PricingTierSectionProps {
  billingCycle: "monthly" | "annually";
  currentPlanCode?: string;
  onSelectPlan: (planName: string) => void;
}

export const PricingTierSection: React.FC<PricingTierSectionProps> = ({
  billingCycle,
  currentPlanCode,
  onSelectPlan,
}) => (
  <div id="pilih-paket" className="scroll-mt-24">
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-4">
      <h3 className="text-lg font-bold text-[#0A0A0A]">
        Pilihan Paket Bisnis Teratur
      </h3>
      <p className="text-xs text-[#525252]">
        Harga indikatif. Perubahan paket dilakukan melalui tim dukungan.
      </p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
      {PLAN_TIERS.map((plan) => (
        <PricingPlanCard
          key={plan.id}
          plan={plan}
          billingCycle={billingCycle}
          isCurrent={plan.id === currentPlanCode}
          onSelect={onSelectPlan}
        />
      ))}
    </div>
  </div>
);
