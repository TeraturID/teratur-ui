import React from "react";
import type { RegisterFormState } from "@/features/auth/types";
import { BusinessIdentityFields } from "./BusinessIdentityFields";
import { BusinessLocationFields } from "./BusinessLocationFields";
import { BusinessPlanField } from "./BusinessPlanField";
import { TermsAgreement } from "./TermsAgreement";
import { AuthButton } from "./ui/AuthButton";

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

  return (
    <div className="w-full">
      <div className={isMobile ? "mb-6" : "mb-5"}>
        <h2 className="font-display text-[1.85rem] font-semibold leading-[1.08] tracking-[-0.045em] text-[#030303]">
          Detail bisnis
        </h2>
        <p className="mt-2.5 text-[13px] leading-[1.5] text-[#5f5f5f]">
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
        <div className="pt-1">
          <TermsAgreement
            formData={formData}
            setFormData={setFormData}
            isMobile={isMobile}
          />
        </div>
        <AuthButton
          type="submit"
          loading={isCompleting}
          loadingLabel="Menyiapkan bisnis..."
          disabled={!formData.acceptedTerms}
        >
          Mulai kelola bisnis
        </AuthButton>
      </form>
    </div>
  );
};
