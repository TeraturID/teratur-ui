import React from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/shared/constants/routes";
import { AuthButton } from "./ui/AuthButton";
import { AuthTextField } from "./ui/AuthField";
import { AUTH_TEXT_LINK_CLASS } from "./ui/authStyles";
import { PasswordStrength } from "./PasswordStrength";
import { PasswordVisibilityToggle } from "./PasswordVisibilityToggle";

interface ResetPasswordFormProps {
  password: string;
  confirmPassword: string;
  passwordError?: string;
  confirmError?: string;
  confirmHelper?: string;
  formError?: string;
  showPassword: boolean;
  showConfirmPassword: boolean;
  loading: boolean;
  onPasswordChange: (value: string) => void;
  onConfirmPasswordChange: (value: string) => void;
  onTogglePassword: () => void;
  onToggleConfirmPassword: () => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
}

export const ResetPasswordForm: React.FC<ResetPasswordFormProps> = ({
  password,
  confirmPassword,
  passwordError,
  confirmError,
  confirmHelper,
  formError,
  showPassword,
  showConfirmPassword,
  loading,
  onPasswordChange,
  onConfirmPasswordChange,
  onTogglePassword,
  onToggleConfirmPassword,
  onSubmit,
}) => (
  <div>
    <h1 className="font-display text-[2.05rem] font-semibold leading-[1.05] tracking-[-0.045em] text-[#030303]">
      Buat password baru
    </h1>
    <p className="mt-3 text-[14px] leading-[1.5] text-[#5f5f5f]">
      Masukkan password baru untuk akun Teratur.Id Anda. Gunakan minimal 8
      karakter.
    </p>

    <form onSubmit={onSubmit} noValidate className="mt-7 space-y-4">
      {formError ? (
        <p
          role="alert"
          className="rounded-[8px] border border-[#f0c2bc] bg-[#fdf3f2] px-4 py-3 text-[13px] leading-[1.5] text-[#b42318]"
        >
          {formError}
        </p>
      ) : null}

      <div>
        <AuthTextField
          id="reset-password-new"
          label="Password baru"
          type={showPassword ? "text" : "password"}
          placeholder="Password baru"
          autoComplete="new-password"
          value={password}
          onChange={(event) => onPasswordChange(event.target.value)}
          error={passwordError}
          helper={passwordError ? undefined : "Minimal 8 karakter."}
          trailing={
            <PasswordVisibilityToggle
              visible={showPassword}
              onToggle={onTogglePassword}
              ariaLabel={
                showPassword ? "Sembunyikan password" : "Tampilkan password"
              }
            />
          }
        />
        <PasswordStrength password={password} />
      </div>

      <AuthTextField
        id="reset-password-confirm"
        label="Konfirmasi password baru"
        type={showConfirmPassword ? "text" : "password"}
        placeholder="Ulangi password baru"
        autoComplete="new-password"
        value={confirmPassword}
        onChange={(event) => onConfirmPasswordChange(event.target.value)}
        error={confirmError}
        helper={confirmHelper}
        helperTone="success"
        trailing={
          <PasswordVisibilityToggle
            visible={showConfirmPassword}
            onToggle={onToggleConfirmPassword}
            ariaLabel={
              showConfirmPassword
                ? "Sembunyikan konfirmasi password"
                : "Tampilkan konfirmasi password"
            }
          />
        }
      />

      <AuthButton
        type="submit"
        loading={loading}
        loadingLabel="Menyimpan password..."
        className="mt-3"
      >
        Simpan password baru
      </AuthButton>
    </form>

    <p className="mt-5 text-[13px] leading-[1.5] text-[#5f5f5f]">
      Ingat password Anda?{" "}
      <Link to={ROUTES.AUTH.LOGIN} className={AUTH_TEXT_LINK_CLASS}>
        Masuk
      </Link>
    </p>
  </div>
);
