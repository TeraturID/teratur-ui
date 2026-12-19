import React from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/shared/constants/routes";
import type { RegisterFormState } from "@/features/auth/types";

interface TermsAgreementProps {
  formData: RegisterFormState;
  setFormData: React.Dispatch<React.SetStateAction<RegisterFormState>>;
  isMobile: boolean;
}

export const TermsAgreement: React.FC<TermsAgreementProps> = ({
  formData,
  setFormData,
  isMobile,
}) => {
  const toggle = () =>
    setFormData((prev) => ({
      ...prev,
      acceptedTerms: !prev.acceptedTerms,
    }));

  if (isMobile) {
    return (
      <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
        <button
          type="button"
          role="switch"
          aria-checked={formData.acceptedTerms}
          onClick={toggle}
          className={`relative inline-flex h-6 w-11 shrink-0 mt-0.5 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
            formData.acceptedTerms ? "bg-[#84C163]" : "bg-slate-300"
          }`}
        >
          <span
            className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
              formData.acceptedTerms ? "translate-x-5" : "translate-x-0"
            }`}
          />
        </button>
        <span
          onClick={toggle}
          className="text-xs text-slate-600 leading-relaxed cursor-pointer select-none"
        >
          Saya menyetujui{" "}
          <Link
            to={ROUTES.TERMS}
            onClick={(e) => e.stopPropagation()}
            className="text-[#558637] font-bold hover:underline"
          >
            Syarat &amp; Ketentuan
          </Link>{" "}
          dan{" "}
          <Link
            to={ROUTES.PRIVACY}
            onClick={(e) => e.stopPropagation()}
            className="text-[#558637] font-bold hover:underline"
          >
            Kebijakan Privasi
          </Link>{" "}
          Teratur.ID
        </span>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3 p-3 border border-slate-200 rounded-xl bg-white">
      <input
        type="checkbox"
        id="terms"
        required
        checked={formData.acceptedTerms}
        onChange={(e) =>
          setFormData((prev) => ({
            ...prev,
            acceptedTerms: e.target.checked,
          }))
        }
        className="mt-0.5 w-4 h-4 rounded border-slate-300 text-[#84C163] focus:ring-[#84C163]/25 cursor-pointer"
      />
      <label
        htmlFor="terms"
        className="text-xs text-slate-600 leading-relaxed cursor-pointer"
      >
        Saya menyetujui{" "}
        <Link
          to={ROUTES.TERMS}
          className="text-[#84C163] font-bold hover:underline"
        >
          Syarat &amp; Ketentuan
        </Link>{" "}
        dan{" "}
        <Link
          to={ROUTES.PRIVACY}
          className="text-[#84C163] font-bold hover:underline"
        >
          Kebijakan Privasi
        </Link>{" "}
        Teratur.ID
      </label>
    </div>
  );
};
