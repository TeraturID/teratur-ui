import React from "react";

interface RegisterBrandingPanelProps {
  currentStep: number;
}

const STEPS = ["Isi data akun", "Verifikasi email", "Mulai kelola bisnis"];

export const RegisterBrandingPanel: React.FC<RegisterBrandingPanelProps> = ({
  currentStep,
}) => (
  <div className="pointer-events-none absolute inset-y-0 right-[clamp(2.5rem,7vw,7rem)] z-10 hidden w-full max-w-[30rem] flex-col justify-center text-right xl:flex">
    <p className="font-display text-[3.4rem] font-medium leading-[1.02] tracking-[-0.055em] text-white">
      Mulai kelola bisnis lebih teratur.
    </p>
    <p className="ml-auto mt-6 max-w-md text-[15px] leading-[1.6] text-white/80">
      Kasir, stok bahan, HPP, dan laporan keuangan dalam satu platform yang
      dibangun untuk bisnis Indonesia.
    </p>
    <ol className="ml-auto mt-10 space-y-2.5 text-[13px] leading-none">
      {STEPS.map((label, index) => {
        const step = index + 1;
        const active = step === currentStep;
        const completed = step < currentStep;
        return (
          <li
            key={label}
            className={
              active
                ? "font-medium text-white"
                : completed
                  ? "text-white/70"
                  : "text-white/45"
            }
          >
            {step}. {label}
          </li>
        );
      })}
    </ol>
  </div>
);
