import React from "react";

interface MobileProgressBarProps {
  currentStep: number;
}

const STEPS = ["Akun", "Verifikasi", "Bisnis"];

export const MobileProgressBar: React.FC<MobileProgressBarProps> = ({
  currentStep,
}) => (
  <div className="mb-7">
    <p className="mb-3 text-[12px] font-medium leading-none text-[#5f5f5f]">
      Langkah {currentStep} dari {STEPS.length}
    </p>
    <div className="grid grid-cols-3 gap-1.5">
      {STEPS.map((label, index) => {
        const step = index + 1;
        const reached = currentStep >= step;
        const active = currentStep === step;
        return (
          <div key={label}>
            <div
              className={`h-[3px] rounded-full transition-colors duration-300 motion-reduce:transition-none ${
                reached ? "bg-[#030303]" : "bg-[#e3e3e3]"
              }`}
            />
            <p
              className={`mt-2 text-[11px] leading-none ${
                active
                  ? "font-medium text-[#030303]"
                  : currentStep > step
                    ? "text-[#5f5f5f]"
                    : "text-[#9a9a9a]"
              }`}
            >
              {label}
            </p>
          </div>
        );
      })}
    </div>
  </div>
);
