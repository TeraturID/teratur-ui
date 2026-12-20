import React from "react";
import type { RegisterFlow } from "@/features/auth/hooks/useRegisterFlow";
import { AuthBrand } from "./ui/AuthBrand";
import { MobileProgressBar } from "./MobileProgressBar";
import { RegisterLegalNote } from "./RegisterLegalNote";
import { RegisterStep1Account } from "./RegisterStep1Account";
import { RegisterStep2Otp } from "./RegisterStep2Otp";
import { RegisterStep3Business } from "./RegisterStep3Business";

interface RegisterMobileViewProps {
  flow: RegisterFlow;
}

export const RegisterMobileView: React.FC<RegisterMobileViewProps> = ({
  flow,
}) => {
  const { step, goBack, formData, setFormData, otp, setOtp } = flow;

  return (
    <div className="flex min-h-dvh flex-col bg-white px-6 pb-10 pt-6 lg:hidden">
      <AuthBrand />
      <div className="flex flex-1 flex-col justify-center py-8">
        <div className="mx-auto w-full max-w-[420px]">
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
              variant="mobile"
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
              variant="mobile"
            />
          )}

          <RegisterLegalNote className="mt-7" />
        </div>
      </div>
    </div>
  );
};
