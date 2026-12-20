import React from "react";

interface MobileProgressBarProps {
  currentStep: number;
  onBack?: () => void;
  className?: string;
}

const STEPS = ["Akun", "Verifikasi", "Bisnis"];

export const MobileProgressBar: React.FC<MobileProgressBarProps> = ({
  currentStep,
  onBack,
  className = "mb-7",
}) => (
  <div className={className}>
    <div className="flex items-center justify-between gap-4">
      <p className="text-[12px] font-medium leading-none text-[#525252]">
        Langkah {currentStep} dari {STEPS.length}
      </p>
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-sm py-0.5 text-[12px] font-medium text-[#525252] transition-colors duration-200 hover:text-[#0A0A0A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] motion-reduce:transition-none"
        >
          <span
            aria-hidden="true"
            className="h-[6px] w-[6px] rotate-45 border-b border-l border-current"
          />
          Kembali
        </button>
      )}
    </div>
    <div className="mt-3 grid grid-cols-3 gap-1.5">
      {STEPS.map((label, index) => {
        const step = index + 1;
        const reached = currentStep >= step;
        const active = currentStep === step;
        return (
          <div key={label}>
            <div
              className={`h-[3px] rounded-full transition-colors duration-300 motion-reduce:transition-none ${
                reached ? "bg-[#0A0A0A]" : "bg-[#E2E2E2]"
              }`}
            />
            <p
              className={`mt-2 text-[11px] leading-none ${
                active
                  ? "font-medium text-[#0A0A0A]"
                  : currentStep > step
                    ? "text-[#525252]"
                    : "text-[#A3A3A3]"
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
