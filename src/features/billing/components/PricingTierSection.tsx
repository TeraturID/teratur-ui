import React from "react";
import { PLAN_TIERS } from "@/features/billing/data/billingPlans";
import { PricingPlanCard } from "@/features/billing/components/PricingPlanCard";

interface PricingTierSectionProps {
  billingCycle: "monthly" | "annually";
  onSelectPlan: (planName: string) => void;
}

export const PricingTierSection: React.FC<PricingTierSectionProps> = ({
  billingCycle,
  onSelectPlan,
}) => (
  <div>
    <h3 className="text-lg font-bold text-[#0A0A0A] mb-4">
      Pilihan Paket Bisnis Teratur
    </h3>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {PLAN_TIERS.map((plan) => (
        <PricingPlanCard
          key={plan.id}
          plan={plan}
          billingCycle={billingCycle}
          onSelect={onSelectPlan}
        />
      ))}
    </div>
  </div>
);
