import React from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/shared/constants/routes";
import type { RegisterFormState } from "@/features/auth/types";
import { AuthCheckbox } from "./ui/AuthCheckbox";

interface TermsAgreementProps {
  formData: RegisterFormState;
  setFormData: React.Dispatch<React.SetStateAction<RegisterFormState>>;
  isMobile: boolean;
}

const linkClass =
  "rounded-sm font-medium text-[#0A0A0A] underline decoration-[#0A0A0A] underline-offset-2 transition-opacity duration-200 hover:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] motion-reduce:transition-none";

export const TermsAgreement: React.FC<TermsAgreementProps> = ({
  formData,
  setFormData,
  isMobile,
}) => (
  <AuthCheckbox
    id={isMobile ? "register-terms-mobile" : "register-terms-desktop"}
    checked={formData.acceptedTerms}
    onChange={(accepted) =>
      setFormData((prev) => ({ ...prev, acceptedTerms: accepted }))
    }
  >
    Saya menyetujui{" "}
    <Link to={ROUTES.TERMS} className={linkClass}>
      Syarat &amp; Ketentuan
    </Link>{" "}
    dan{" "}
    <Link to={ROUTES.PRIVACY} className={linkClass}>
      Kebijakan Privasi
    </Link>{" "}
    Teratur.Id.
  </AuthCheckbox>
);
