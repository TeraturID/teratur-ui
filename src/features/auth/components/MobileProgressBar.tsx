import React from "react";
import { Check } from "lucide-react";

interface MobileProgressBarProps {
  currentStep: number;
}

export const MobileProgressBar: React.FC<MobileProgressBarProps> = ({
  currentStep,
}) => {
  const steps = [{ label: "Akun" }, { label: "Verifikasi" }, { label: "Bisnis" }];

  return (
    <div className="w-full bg-white/80 backdrop-blur-md border border-slate-200/70 rounded-2xl p-3.5 mb-6 shadow-xs">
      <div className="flex gap-1.5 mb-2.5">
        {steps.map((_, i) => {
          const stepNum = i + 1;
          const filled = currentStep >= stepNum;
          return (
            <div
              key={i}
              className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
                filled ? "bg-[#84C163]" : "bg-slate-200/90"
              }`}
            />
          );
        })}
      </div>
      <div className="flex justify-between">
        {steps.map((s, i) => {
          const stepNum = i + 1;
          const isCompleted = currentStep > stepNum;
          const isActive = currentStep === stepNum;
          return (
            <div key={i} className="flex items-center gap-1.5">
              <div
                className={`w-4 h-4 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isCompleted || isActive ? "bg-[#84C163]" : "bg-slate-200"
                }`}
              >
                {isCompleted ? (
                  <Check className="w-2.5 h-2.5 text-white" />
                ) : (
                  <span
                    className={`text-[9px] font-black ${
                      isActive ? "text-white" : "text-slate-500"
                    }`}
                  >
                    {stepNum}
                  </span>
                )}
              </div>
              <span
                className={`text-[11px] font-bold ${
                  isActive || isCompleted ? "text-slate-800" : "text-slate-400"
                }`}
              >
                {s.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
