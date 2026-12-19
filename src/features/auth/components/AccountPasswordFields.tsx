import React from "react";
import { AlertCircle, Check, Lock } from "lucide-react";
import type { RegisterFormState } from "@/features/auth/types";
import { PasswordStrength } from "./PasswordStrength";
import { PasswordVisibilityToggle } from "./PasswordVisibilityToggle";
import { RegisterTextField } from "./RegisterTextField";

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
  return (
    <>
      <div>
        <RegisterTextField
          label="Password"
          type={showPassword ? "text" : "password"}
          placeholder="Buat password (min 8 karakter)"
          value={formData.password}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, password: e.target.value }))
          }
          isMobile={isMobile}
          icon={Lock}
          trailing={
            <PasswordVisibilityToggle
              visible={showPassword}
              onToggle={() => setShowPassword(!showPassword)}
              isMobile={isMobile}
              ariaLabel="Toggle password visibility"
            />
          }
        />
        <PasswordStrength password={formData.password} isMobile={isMobile} />
      </div>

      <div>
        <RegisterTextField
          label="Konfirmasi Password"
          type={showConfirm ? "text" : "password"}
          placeholder="Ulangi password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          isMobile={isMobile}
          icon={Lock}
          inputClassName={
            confirmPassword && !passwordMatch
              ? "!border-red-400 focus:!border-red-400 focus:!ring-red-400/25"
              : confirmPassword && passwordMatch
                ? "!border-[#84C163] focus:!border-[#84C163] focus:!ring-[#84C163]/25"
                : ""
          }
          trailing={
            <PasswordVisibilityToggle
              visible={showConfirm}
              onToggle={() => setShowConfirm(!showConfirm)}
              isMobile={isMobile}
              ariaLabel="Toggle confirm password visibility"
            />
          }
        />
        {confirmPassword && (
          <p
            className={`mt-1.5 text-[11px] flex items-center gap-1 font-medium ${
              isMobile ? "pl-2" : ""
            } ${passwordMatch ? "text-[#84C163]" : "text-red-500"}`}
          >
            {passwordMatch ? (
              <>
                <Check className="w-3 h-3" /> Password cocok
              </>
            ) : (
              <>
                <AlertCircle className="w-3 h-3" /> Password tidak cocok
              </>
            )}
          </p>
        )}
      </div>
    </>
  );
};
