import React from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/shared/constants/routes";
import { AuthButton } from "./ui/AuthButton";
import { AuthTextField } from "./ui/AuthField";
import { AUTH_TEXT_LINK_CLASS } from "./ui/authStyles";

interface ForgotPasswordFormProps {
  email: string;
  error?: string;
  loading: boolean;
  onEmailChange: (value: string) => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
}

export const ForgotPasswordForm: React.FC<ForgotPasswordFormProps> = ({
  email,
  error,
  loading,
  onEmailChange,
  onSubmit,
}) => (
  <div>
    <h1 className="font-display text-[2.05rem] font-semibold leading-[1.05] tracking-[-0.045em] text-[#030303]">
      Lupa password?
    </h1>
    <p className="mt-3 text-[14px] leading-[1.5] text-[#5f5f5f]">
      Masukkan alamat email yang terdaftar. Kami akan mengirimkan tautan untuk
      membuat password baru.
    </p>

    <form onSubmit={onSubmit} noValidate className="mt-7 space-y-4">
      <AuthTextField
        id="forgot-password-email"
        label="Email"
        type="email"
        placeholder="Alamat email terdaftar"
        autoComplete="email"
        value={email}
        onChange={(event) => onEmailChange(event.target.value)}
        error={error}
      />
      <AuthButton
        type="submit"
        loading={loading}
        loadingLabel="Mengirim tautan..."
        className="mt-3"
      >
        Kirim tautan reset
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
