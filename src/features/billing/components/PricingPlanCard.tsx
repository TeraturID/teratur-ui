import React from "react";
import { CheckCircle2 } from "lucide-react";
import type { PlanTier } from "@/features/billing/types";

interface PricingPlanCardProps {
  plan: PlanTier;
  billingCycle: "monthly" | "annually";
  onSelect: (planName: string) => void;
}

export const PricingPlanCard: React.FC<PricingPlanCardProps> = ({
  plan,
  billingCycle,
  onSelect,
}) => {
  const price = billingCycle === "monthly" ? plan.monthly : plan.annual;

  if (plan.current) {
    return (
      <div className="bg-white p-6 rounded-2xl border-2 border-[#84C163] shadow-md shadow-[#84C163]/10 relative flex flex-col justify-between transition-[translate,box-shadow] duration-300 ease-out hover:-translate-y-0.5">
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#84C163] text-white text-[10px] font-black tracking-wider uppercase px-3 py-0.5 rounded-full">
          PAKET ANDA SAAT INI
        </span>
        <div>
          <h4 className="text-base font-bold text-slate-900">{plan.name}</h4>
          <p className="text-xs text-slate-500 mt-1">{plan.desc}</p>
          <div className="mt-4 mb-5">
            <span className="text-2xl font-black text-[#84C163]">{price}</span>
            <span className="text-xs text-slate-400"> / bulan</span>
          </div>
          <ul className="space-y-2.5 text-xs text-slate-600">
            {plan.features.map((feature) => (
              <li key={feature} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#84C163]" /> {feature}
              </li>
            ))}
          </ul>
        </div>
        <button
          disabled
          className="mt-6 w-full py-2.5 bg-slate-100 font-bold text-xs text-slate-400 rounded-xl cursor-default"
        >
          {plan.cta}
        </button>
      </div>
    );
  }

  const isEnterprise = plan.id === "enterprise";

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between transition-[translate,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:shadow-md hover:border-[#337DBC]/30">
      <div>
        <h4 className="text-base font-bold text-slate-900">{plan.name}</h4>
        <p className="text-xs text-slate-500 mt-1">{plan.desc}</p>
        <div className="mt-4 mb-5">
          <span className="text-2xl font-black text-slate-900">{price}</span>
          <span className="text-xs text-slate-400"> / bulan</span>
        </div>
        <ul className="space-y-2.5 text-xs text-slate-600">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#84C163]" /> {feature}
            </li>
          ))}
        </ul>
      </div>
      <button
        onClick={() => onSelect(plan.name)}
        className={
          isEnterprise
            ? "mt-6 w-full py-2.5 bg-[#337DBC] hover:bg-[#286396] font-bold text-xs text-white rounded-xl shadow-xs transition-[translate,box-shadow,background-color] duration-200 hover:-translate-y-0.5 cursor-pointer"
            : "mt-6 w-full py-2.5 border border-slate-200 hover:border-slate-300 font-bold text-xs text-slate-700 rounded-xl transition-[background-color,border-color,translate] duration-200 hover:-translate-y-0.5 hover:bg-slate-50 cursor-pointer"
        }
      >
        {plan.cta}
      </button>
    </div>
  );
};
