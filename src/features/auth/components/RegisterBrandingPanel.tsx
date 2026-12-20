import React from "react";
import { IloveTeraturBgAuth, IloveTeraturBgAuthSrcSet } from "@/shared/assets";
import { LazyImage } from "@/shared/ui/LazyImage";

interface RegisterBrandingPanelProps {
  currentStep: number;
}

const STEPS = ["Isi data akun", "Verifikasi email", "Mulai kelola bisnis"];

export const RegisterBrandingPanel: React.FC<RegisterBrandingPanelProps> = ({
  currentStep,
}) => (
  <aside className="flex min-h-dvh flex-col justify-center border-l border-[#0A0A0A]/10 bg-white px-10 py-10 xl:px-16 xl:py-12">
    <div className="mx-auto w-full max-w-[596px]">
      <div className="relative h-[min(58vh,596px)] w-full overflow-hidden bg-[#0a0a0a] rounded-xl">
        <LazyImage
          src={IloveTeraturBgAuth}
          srcSet={IloveTeraturBgAuthSrcSet}
          sizes="(min-width: 1280px) 596px, 46vw"
          width={960}
          height={540}
          alt=""
          loading="lazy"
          placeholderClassName="bg-[#1A1A1A]"
          fallbackClassName="bg-[#1A1A1A]"
          className="absolute inset-0 h-full w-full object-cover opacity-25 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A] via-[#0A0A0A]/85 to-[#0A0A0A]/55" />
        <div className="relative flex h-full items-center px-8 xl:px-10">
          <ol
            aria-label="Tahap pendaftaran"
            className="space-y-1 font-display text-[1.55rem] leading-[1.25] tracking-[-0.03em]"
          >
            {STEPS.map((label, index) => {
              const step = index + 1;
              const active = step === currentStep;
              const completed = step < currentStep;
              return (
                <li
                  key={label}
                  aria-current={active ? "step" : undefined}
                  className={
                    active
                      ? "text-white"
                      : completed
                        ? "text-white/55"
                        : "text-white/25"
                  }
                >
                  {label}
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="font-display text-[1.9rem] font-normal leading-[1.1] tracking-[-0.035em] text-[#0A0A0A]">
          Mulai kelola bisnis lebih teratur.
        </h2>
        <p className="mt-3 max-w-lg text-[15px] leading-[1.55] text-[#525252]">
          Kasir, stok bahan, HPP, dan laporan keuangan dalam satu sistem yang
          dirancang untuk bisnis kuliner dan ritel Indonesia.
        </p>
        <p className="mt-5 text-[12px] leading-[1.5] text-[#525252]">
          Data bisnis Anda dienkripsi dan tersimpan aman.
        </p>
      </div>
    </div>
  </aside>
);
