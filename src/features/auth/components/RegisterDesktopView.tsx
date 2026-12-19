import React from "react";
import { Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import type { RegisterFlow } from "@/features/auth/hooks/useRegisterFlow";
import { RegisterBrandingPanel } from "./RegisterBrandingPanel";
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
    <div className="hidden lg:grid w-full max-w-5xl mx-auto grid-cols-2 gap-0 rounded-3xl overflow-hidden shadow-2xl shadow-slate-200/60 bg-white">
      <RegisterBrandingPanel currentStep={step} />

      <div className="relative flex flex-col justify-center px-10 py-10">
        {step > 1 ? (
          <button
            type="button"
            onClick={goBack}
            className="absolute top-6 right-6 inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-[#84C163] transition-colors bg-white/90 px-4 py-2 rounded-full border border-slate-200/80 shadow-md hover:shadow-lg hover:border-[#84C163]/40 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" /> Kembali
          </button>
        ) : (
          <Link
            to="/"
            className="absolute top-6 right-6 inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-[#84C163] transition-colors bg-white/90 px-4 py-2 rounded-full border border-slate-200/80 shadow-md hover:shadow-lg hover:border-[#84C163]/40"
          >
            <ChevronLeft className="w-4 h-4" /> Kembali
          </Link>
        )}

        <div className="mb-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">
          Langkah {step} dari {totalSteps}
        </div>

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
            variant="desktop"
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
      </div>
    </div>
  );
};
