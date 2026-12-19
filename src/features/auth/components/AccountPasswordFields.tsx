import React from "react";
import type { RegisterFormState } from "@/features/auth/types";
import { AuthTextField } from "./ui/AuthField";
import { PasswordStrength } from "./PasswordStrength";
import { PasswordVisibilityToggle } from "./PasswordVisibilityToggle";

interface AccountPasswordFieldsProps {
  formData: RegisterFormState;
  setFormData: React.Dispatch<React.SetStateAction<RegisterFormState>>;
  isMobile: boolean;
  confirmPassword: string;
  setConfirmPassword: (value: string) => void;
  showPassword: boolean;
  setShowPassword: (value: boolean) => void;
  showConfirm: boolean;
  setShowConfirm: (value: boolean) => void;
  passwordMatch: boolean;
}

export const AccountPasswordFields: React.FC<AccountPasswordFieldsProps> = ({
  formData,
  setFormData,
  isMobile,
  confirmPassword,
  setConfirmPassword,
  showPassword,
  setShowPassword,
  showConfirm,
  setShowConfirm,
  passwordMatch,
}) => {
  const suffix = isMobile ? "mobile" : "desktop";
  const hasMismatch = Boolean(confirmPassword) && !passwordMatch;
  const hasMatch = Boolean(confirmPassword) && passwordMatch;

  return (
    <>
      <div>
        <AuthTextField
          id={`register-password-${suffix}`}
          label="Password"
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          autoComplete="new-password"
          value={formData.password}
          onChange={(event) =>
            setFormData((prev) => ({ ...prev, password: event.target.value }))
          }
          helper="Minimal 8 karakter."
          trailing={
            <PasswordVisibilityToggle
              visible={showPassword}
              onToggle={() => setShowPassword(!showPassword)}
              ariaLabel={
                showPassword ? "Sembunyikan password" : "Tampilkan password"
              }
            />
          }
        />
        <PasswordStrength password={formData.password} />
      </div>

      <AuthTextField
        id={`register-confirm-password-${suffix}`}
        label="Konfirmasi password"
        type={showConfirm ? "text" : "password"}
        placeholder="Konfirmasi password"
        autoComplete="new-password"
        value={confirmPassword}
        onChange={(event) => setConfirmPassword(event.target.value)}
        error={hasMismatch ? "Password tidak cocok." : undefined}
        helper={hasMatch ? "Password cocok." : undefined}
        helperTone="success"
        trailing={
          <PasswordVisibilityToggle
            visible={showConfirm}
            onToggle={() => setShowConfirm(!showConfirm)}
            ariaLabel={
              showConfirm
                ? "Sembunyikan konfirmasi password"
                : "Tampilkan konfirmasi password"
            }
          />
        }
      />
    </>
  );
};
