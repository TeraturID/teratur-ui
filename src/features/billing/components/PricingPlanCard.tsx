import React from "react";
import { CheckCircle2 } from "lucide-react";
import type { PlanTier } from "@/features/billing/types";

interface PricingPlanCardProps {
  plan: PlanTier;
  billingCycle: "monthly" | "annually";
  isCurrent: boolean;
  onSelect: (planName: string) => void;
}

export const PricingPlanCard: React.FC<PricingPlanCardProps> = ({
  plan,
  billingCycle,
  isCurrent,
  onSelect,
}) => {
  const price = billingCycle === "monthly" ? plan.monthly : plan.annual;

  if (isCurrent) {
    return (
      <div className="bg-white p-6 rounded-2xl border-2 border-[#48C92B] shadow-md shadow-[#48C92B]/10 relative flex flex-col justify-between transition-[translate,box-shadow] duration-300 ease-out hover:-translate-y-0.5">
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#48C92B] text-[#0A0A0A] text-[10px] font-black tracking-wider uppercase px-3 py-0.5 rounded-full">
          PAKET ANDA SAAT INI
        </span>
        <div>
          <h4 className="text-base font-bold text-[#0A0A0A]">{plan.name}</h4>
          <p className="text-xs text-[#525252] mt-1">{plan.desc}</p>
          <div className="mt-4 mb-5">
            <span className="text-2xl font-black text-[#1D7F0E]">{price}</span>
            <span className="text-xs text-[#525252]"> / bulan</span>
          </div>
          <ul className="space-y-2.5 text-xs text-[#525252]">
            {plan.features.map((feature) => (
              <li key={feature} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#1D7F0E]" /> {feature}
              </li>
            ))}
          </ul>
        </div>
        <button
          disabled
          className="mt-6 w-full py-2.5 bg-[#F6F6F6] font-bold text-xs text-[#525252] rounded-xl cursor-default"
        >
          Paket Anda Saat Ini
        </button>
      </div>
    );
  }

  const isEnterprise = plan.id === "business";

  return (
    <div className="bg-white p-6 rounded-2xl border border-[#E2E2E2]/80 shadow-xs flex flex-col justify-between transition-[translate,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:shadow-md hover:border-[#0066FF]/30">
      <div>
        <h4 className="text-base font-bold text-[#0A0A0A]">{plan.name}</h4>
        <p className="text-xs text-[#525252] mt-1">{plan.desc}</p>
        <div className="mt-4 mb-5">
          <span className="text-2xl font-black text-[#0A0A0A]">{price}</span>
          <span className="text-xs text-[#525252]"> / bulan</span>
        </div>
        <ul className="space-y-2.5 text-xs text-[#525252]">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#1D7F0E]" /> {feature}
            </li>
          ))}
        </ul>
      </div>
      <button
        onClick={() => onSelect(plan.name)}
        className={
          isEnterprise
            ? "mt-6 w-full py-2.5 bg-[#0066FF] hover:bg-[#0052CC] font-bold text-xs text-white rounded-xl shadow-xs transition-[translate,box-shadow,background-color] duration-200 hover:-translate-y-0.5 cursor-pointer"
            : "mt-6 w-full py-2.5 border border-[#E2E2E2] hover:border-[#E2E2E2] font-bold text-xs text-[#525252] rounded-xl transition-[background-color,border-color,translate] duration-200 hover:-translate-y-0.5 hover:bg-[#F6F6F6] cursor-pointer"
        }
      >
        {plan.cta}
      </button>
    </div>
  );
};
