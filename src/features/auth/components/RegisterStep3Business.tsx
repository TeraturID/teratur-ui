import React from "react";
import { CheckCircle } from "lucide-react";
import type { RegisterFormState } from "@/features/auth/types";
import { BusinessIdentityFields } from "./BusinessIdentityFields";
import { BusinessLocationFields } from "./BusinessLocationFields";
import { BusinessPlanField } from "./BusinessPlanField";
import { TermsAgreement } from "./TermsAgreement";

interface RegisterStep3BusinessProps {
  formData: RegisterFormState;
  setFormData: React.Dispatch<React.SetStateAction<RegisterFormState>>;
  onSubmit: (e: React.FormEvent) => void;
  isCompleting: boolean;
  variant?: "mobile" | "desktop";
}

export const RegisterStep3Business: React.FC<RegisterStep3BusinessProps> = ({
  formData,
  setFormData,
  onSubmit,
  isCompleting,
  variant = "mobile",
}) => {
  const isMobile = variant === "mobile";

  const btn = isMobile
    ? "w-full h-[52px] flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#84C163] to-[#639F44] hover:from-[#76b355] hover:to-[#568e39] text-white font-bold text-sm transition-all shadow-lg shadow-[#84C163]/30 active:scale-[0.98] cursor-pointer disabled:opacity-60"
    : "w-full flex items-center justify-center gap-2 bg-[#84C163] hover:bg-[#72ad52] text-white font-semibold py-3.5 rounded-xl text-sm transition-all shadow-md shadow-[#84C163]/20 cursor-pointer disabled:opacity-60";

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
          <span>Detail Bisnis</span>
          {isMobile && (
            <span className="text-2xl" role="img" aria-label="store">
              🏪
            </span>
          )}
        </h2>
        <p className="text-slate-500 text-sm leading-relaxed">
          Lengkapi informasi bisnis Anda untuk mulai mengelola.
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        <BusinessIdentityFields
          formData={formData}
          setFormData={setFormData}
          isMobile={isMobile}
        />

        <BusinessLocationFields
          formData={formData}
          setFormData={setFormData}
          isMobile={isMobile}
        />

        <BusinessPlanField
          formData={formData}
          setFormData={setFormData}
          isMobile={isMobile}
        />

        <TermsAgreement
          formData={formData}
          setFormData={setFormData}
          isMobile={isMobile}
        />

        <button
          type="submit"
          disabled={isCompleting || !formData.acceptedTerms}
          className={btn}
        >
          {isCompleting ? (
            "Menyiapkan Bisnis Anda..."
          ) : (
            <>
              <CheckCircle className="w-4 h-4" /> Mulai Kelola Bisnis
            </>
          )}
        </button>
      </form>
    </div>
  );
};
