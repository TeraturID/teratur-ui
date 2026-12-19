import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { ROUTES } from "@/shared/constants/routes";
import type { RegisterFormState } from "@/features/auth/types";
import { AccountIdentityFields } from "./AccountIdentityFields";
import { AccountPasswordFields } from "./AccountPasswordFields";
import { AuthButton } from "./ui/AuthButton";
import { AUTH_TEXT_LINK_CLASS } from "./ui/authStyles";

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
  const isFormValid = Boolean(
    formData.fullName.trim() &&
      formData.email.trim() &&
      formData.phone.trim() &&
      formData.password.length >= 8 &&
      formData.password === confirmPassword,
  );

  return (
    <div className="w-full">
      <div className={isMobile ? "mb-6" : "mb-5"}>
        <h2 className="font-display text-[1.85rem] font-semibold leading-[1.08] tracking-[-0.045em] text-[#030303]">
          Buat akun gratis
        </h2>
        <p className="mt-2.5 text-[13px] leading-[1.5] text-[#5f5f5f]">
          Gratis, tanpa kartu kredit. Lengkapi data akun Anda.
        </p>
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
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

        <AuthButton
          type="submit"
          loading={isLoading}
          loadingLabel="Memproses akun..."
          disabled={!isFormValid}
        >
          Lanjutkan
        </AuthButton>

        {!isMobile && (
          <p className="text-center text-[13px] leading-[1.5] text-[#5f5f5f]">
            Sudah punya akun?{" "}
            <NavLink to={ROUTES.AUTH.LOGIN} className={AUTH_TEXT_LINK_CLASS}>
              Masuk
            </NavLink>
          </p>
        )}
      </form>
    </div>
  );
};
