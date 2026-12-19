import React from "react";
import {
  IloveTeraturBgAuth,
  IloveTeraturBgAuthSrcSet,
} from "@/shared/assets";
import type { RegisterFlow } from "@/features/auth/hooks/useRegisterFlow";
import { AuthBrand } from "./ui/AuthBrand";
import { RegisterBrandingPanel } from "./RegisterBrandingPanel";
import { RegisterLegalNote } from "./RegisterLegalNote";
import { RegisterStep1Account } from "./RegisterStep1Account";
import { RegisterStep2Otp } from "./RegisterStep2Otp";
import { RegisterStep3Business } from "./RegisterStep3Business";

interface RegisterDesktopViewProps {
  flow: RegisterFlow;
}

export const RegisterDesktopView: React.FC<RegisterDesktopViewProps> = ({
  flow,
}) => {
  const { step, totalSteps, goBack, formData, setFormData, otp, setOtp } = flow;

  return (
    <div className="relative hidden min-h-dvh overflow-hidden bg-[#1a1a1a] lg:block">
      <img
        src={IloveTeraturBgAuth}
        srcSet={IloveTeraturBgAuthSrcSet}
        sizes="(min-width: 1440px) 1440px, 100vw"
        width={1440}
        height={810}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#0a0a0a]/55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/20 to-black/30"
      />

      <RegisterBrandingPanel currentStep={step} />

      <div className="relative z-10 flex min-h-dvh items-center px-[clamp(2rem,7.8vw,7rem)] py-8">
        <div className="site-no-scrollbar max-h-[calc(100dvh-4rem)] w-full max-w-[500px] overflow-y-auto rounded-[20px] bg-white px-8 py-8 shadow-[0_24px_80px_rgba(0,0,0,0.25)]">
          <header className="mb-6 flex items-center justify-between gap-4">
            <AuthBrand />
            <span className="shrink-0 rounded-full bg-[#f2f2f2] px-3 py-1.5 text-[12px] font-medium leading-none text-[#5f5f5f]">
              Langkah {step} dari {totalSteps}
            </span>
          </header>

          {step > 1 && (
            <button
              type="button"
              onClick={goBack}
              className="mb-4 inline-flex items-center gap-2 rounded-md py-1 text-[13px] font-medium text-[#5f5f5f] transition-colors duration-200 hover:text-[#030303] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#030303] motion-reduce:transition-none"
            >
              <span
                aria-hidden="true"
                className="h-[6px] w-[6px] rotate-45 border-b border-l border-current"
              />
              Kembali
            </button>
          )}

          {step === 1 && (
            <RegisterStep1Account
              formData={formData}
              setFormData={setFormData}
              onNext={flow.handleStep1Submit}
              isLoading={flow.isRegistering}
              variant="desktop"
            />
          )}
          {step === 2 && (
            <RegisterStep2Otp
              otp={otp}
              setOtp={setOtp}
              onVerify={flow.handleStep2Verify}
              onResend={flow.handleResendOtp}
              isVerifying={flow.isVerifyingOtp}
              isResending={flow.isResendingOtp}
              email={formData.email}
            />
          )}
          {step === 3 && (
            <RegisterStep3Business
              formData={formData}
              setFormData={setFormData}
              onSubmit={flow.handleStep3Submit}
              isCompleting={flow.isCompletingRegistration}
              variant="desktop"
            />
          )}

          <RegisterLegalNote className="mt-6" />
        </div>
      </div>
    </div>
  );
};
