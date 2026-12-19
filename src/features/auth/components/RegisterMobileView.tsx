import React from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { IloveTeraturLogo } from "@/shared/assets";
import { ROUTES } from "@/shared/constants/routes";
import type { RegisterFlow } from "@/features/auth/hooks/useRegisterFlow";
import { MobileProgressBar } from "./MobileProgressBar";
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
    <div className="lg:hidden relative min-h-dvh w-full bg-[#F5F7F8] flex flex-col justify-between px-6 pt-6 pb-8 overflow-x-hidden">
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-[#84C163]/25 via-[#84C163]/10 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col">
        <div className="flex items-center justify-between mb-6">
          {step > 1 ? (
            <button
              type="button"
              onClick={goBack}
              aria-label="Kembali ke langkah sebelumnya"
              className="w-11 h-11 rounded-full bg-white shadow-sm border border-slate-100 flex items-center justify-center text-slate-800 hover:bg-slate-50 active:scale-95 transition-all cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          ) : (
            <Link
              to="/"
              aria-label="Kembali ke beranda"
              className="w-11 h-11 rounded-full bg-white shadow-sm border border-slate-100 flex items-center justify-center text-slate-800 hover:bg-slate-50 active:scale-95 transition-all"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
          )}

          <Link to="/" className="flex items-center gap-2">
            <img
              src={IloveTeraturLogo}
              alt="Teratur logo"
              className="h-7 w-7 object-contain"
            />
            <span className="text-base font-extrabold text-slate-900 tracking-tight">
              Teratur.<span className="text-[#84C163]">ID</span>
            </span>
          </Link>
        </div>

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
            variant="mobile"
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
      </div>

      <div className="relative z-10 pt-8 text-center space-y-3">
        {step === 1 && (
          <p className="text-xs text-slate-600 font-medium">
            Sudah punya akun?{" "}
            <NavLink
              to={ROUTES.AUTH.LOGIN}
              className="font-bold text-[#558637] hover:text-[#84C163] transition-colors"
            >
              Masuk sekarang
            </NavLink>
          </p>
        )}

        <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
          <ShieldCheck className="w-3.5 h-3.5 text-[#84C163]" />
          <span>Terenkripsi SSL 256-bit</span>
        </div>
      </div>
    </div>
  );
};
