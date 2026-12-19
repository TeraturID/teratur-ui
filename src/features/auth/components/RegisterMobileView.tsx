import React from "react";
import { NavLink } from "react-router-dom";
import { ROUTES } from "@/shared/constants/routes";
import type { RegisterFlow } from "@/features/auth/hooks/useRegisterFlow";
import { AuthBrand } from "./ui/AuthBrand";
import { AUTH_TEXT_LINK_CLASS } from "./ui/authStyles";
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
    <div className="min-h-dvh bg-white px-6 pb-10 pt-6 lg:hidden">
      <div className="flex items-center justify-between gap-4">
        <AuthBrand />
        {step > 1 && (
          <button
            type="button"
            onClick={goBack}
            className="inline-flex items-center gap-2 rounded-md py-1 text-[13px] font-medium text-[#5f5f5f] transition-colors duration-200 hover:text-[#030303] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#030303] motion-reduce:transition-none"
          >
            <span
              aria-hidden="true"
              className="h-[6px] w-[6px] rotate-45 border-b border-l border-current"
            />
            Kembali
          </button>
        )}
      </div>

      <div className="mx-auto mt-7 w-full max-w-[420px]">
        <MobileProgressBar currentStep={step} />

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

        <div className="mt-7">
          {step === 1 && (
            <p className="text-center text-[13px] leading-[1.5] text-[#5f5f5f]">
              Sudah punya akun?{" "}
              <NavLink to={ROUTES.AUTH.LOGIN} className={AUTH_TEXT_LINK_CLASS}>
                Masuk
              </NavLink>
            </p>
          )}
          <RegisterLegalNote className={step === 1 ? "mt-5" : ""} />
        </div>
      </div>
    </div>
  );
};
