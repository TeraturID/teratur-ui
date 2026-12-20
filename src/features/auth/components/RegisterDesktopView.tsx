import React from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/shared/constants/routes";
import type { RegisterFlow } from "@/features/auth/hooks/useRegisterFlow";
import { AuthBrand } from "./ui/AuthBrand";
import { MobileProgressBar } from "./MobileProgressBar";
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
  const { step, goBack, formData, setFormData, otp, setOtp } = flow;

  return (
    <div className="hidden min-h-dvh bg-white lg:grid lg:grid-cols-2">
      <section className="flex min-h-dvh flex-col px-10 py-10 xl:px-16 xl:py-12">
        <div className="flex items-center justify-between gap-4">
          <AuthBrand />
          <Link
            to={ROUTES.LANDING}
            className="rounded-sm text-[13px] font-medium text-[#525252] underline-offset-4 transition-colors duration-200 hover:text-[#0A0A0A] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] motion-reduce:transition-none"
          >
            Kembali ke beranda
          </Link>
        </div>

        <div className="flex flex-1 items-center py-10">
          <div className="w-full max-w-[588px]">
            <MobileProgressBar
              currentStep={step}
              onBack={step > 1 ? goBack : undefined}
            />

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

            <RegisterLegalNote className="mt-8" />
          </div>
        </div>
      </section>

      <RegisterBrandingPanel currentStep={step} />
    </div>
  );
};
