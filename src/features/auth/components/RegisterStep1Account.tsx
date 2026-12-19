import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";
import type { RegisterFormState } from "@/features/auth/types";
import { AccountIdentityFields } from "./AccountIdentityFields";
import { AccountPasswordFields } from "./AccountPasswordFields";

interface RegisterStep1AccountProps {
  formData: RegisterFormState;
  setFormData: React.Dispatch<React.SetStateAction<RegisterFormState>>;
  onNext: () => void;
  isLoading: boolean;
  variant?: "mobile" | "desktop";
}

export const RegisterStep1Account: React.FC<RegisterStep1AccountProps> = ({
  formData,
  setFormData,
  onNext,
  isLoading,
  variant = "mobile",
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState("");
  const isMobile = variant === "mobile";

  const passwordMatch =
    !confirmPassword || formData.password === confirmPassword;
  const isFormValid =
    formData.fullName.trim() &&
    formData.email.trim() &&
    formData.phone.trim() &&
    formData.password.length >= 8 &&
    formData.password === confirmPassword;

  const btn = isMobile
    ? "w-full h-[52px] flex items-center justify-center gap-2 rounded-full font-bold text-sm transition-all duration-200 mt-3"
    : "w-full flex items-center justify-center gap-2 font-semibold py-3.5 rounded-xl text-sm transition-all duration-200 mt-2";

  return (
    <div className="w-full">
      <div className={isMobile ? "mb-6" : "mb-5"}>
        <h2
          className={`font-extrabold text-slate-900 tracking-tight ${
            isMobile
              ? "text-[26px] flex items-center gap-2 mb-1.5"
              : "text-xl mb-1"
          }`}
        >
          <span>Buat Akun Baru</span>
          {isMobile && (
            <span className="text-2xl" role="img" aria-label="rocket">
              🚀
            </span>
          )}
        </h2>
        <p className="text-slate-500 text-sm leading-relaxed">
          Lengkapi data di bawah. Gratis, tanpa kartu kredit.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (isFormValid && !isLoading) onNext();
        }}
        className="space-y-4"
      >
        <AccountIdentityFields
          formData={formData}
          setFormData={setFormData}
          isMobile={isMobile}
        />

        <AccountPasswordFields
          formData={formData}
          setFormData={setFormData}
          isMobile={isMobile}
          confirmPassword={confirmPassword}
          setConfirmPassword={setConfirmPassword}
          showPassword={showPassword}
          setShowPassword={setShowPassword}
          showConfirm={showConfirm}
          setShowConfirm={setShowConfirm}
          passwordMatch={passwordMatch}
        />

        <button
          type="submit"
          disabled={!isFormValid || isLoading}
          className={`${btn} ${
            isFormValid && !isLoading
              ? isMobile
                ? "bg-gradient-to-r from-[#84C163] to-[#639F44] hover:from-[#76b355] hover:to-[#568e39] text-white shadow-lg shadow-[#84C163]/30 active:scale-[0.98] cursor-pointer"
                : "bg-[#84C163] hover:bg-[#72ad52] active:bg-[#5a9940] text-white shadow-lg shadow-[#84C163]/25 cursor-pointer"
              : isMobile
                ? "bg-slate-200/80 text-slate-400 cursor-not-allowed"
                : "bg-slate-100 text-slate-400 cursor-not-allowed"
          }`}
        >
          {isLoading ? (
            "Memproses Akun..."
          ) : (
            <>
              Lanjutkan <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>

        {!isMobile && (
          <p className="text-center text-sm text-slate-500">
            Sudah punya akun?{" "}
            <NavLink
              to={ROUTES.AUTH.LOGIN}
              className="text-[#84C163] font-bold hover:underline"
            >
              Masuk
            </NavLink>
          </p>
        )}
      </form>
    </div>
  );
};
