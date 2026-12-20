import React from "react";
import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";
import { AuthButton } from "./ui/AuthButton";
import { AUTH_BUTTON_PRIMARY_CLASS } from "./ui/authStyles";

interface ForgotPasswordSentStateProps {
  email: string;
  loading: boolean;
  onResend: () => void;
  onChangeEmail: () => void;
}

export const ForgotPasswordSentState: React.FC<
  ForgotPasswordSentStateProps
> = ({ email, loading, onResend, onChangeEmail }) => (
  <div role="status" aria-live="polite">
    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#ECFAE9] text-[#1D7F0E]">
      <CheckCircle2 className="h-6 w-6" />
    </span>
    <h1 className="mt-5 font-display text-[2.05rem] font-semibold leading-[1.05] tracking-[-0.045em] text-[#0A0A0A]">
      Cek email Anda
    </h1>
    <p className="mt-3 text-[14px] leading-[1.55] text-[#525252]">
      Jika{" "}
      <span className="font-medium text-[#0A0A0A]">{email}</span> terdaftar,
      kami telah mengirimkan tautan untuk membuat password baru. Tautan berlaku
      selama 1 jam.
    </p>

    <div className="mt-7 space-y-3">
      <Link to={ROUTES.AUTH.LOGIN} className={AUTH_BUTTON_PRIMARY_CLASS}>
        Kembali ke halaman masuk
      </Link>
      <AuthButton
        type="button"
        variant="secondary"
        loading={loading}
        loadingLabel="Mengirim ulang..."
        onClick={onResend}
      >
        Kirim ulang email
      </AuthButton>
    </div>

    <p className="mt-5 text-[12px] leading-[1.55] text-[#525252]">
      Tidak menemukan email? Periksa folder spam atau promosi terlebih dahulu.
    </p>
    <button
      type="button"
      onClick={onChangeEmail}
      className="mt-3 rounded-sm text-[12px] font-medium text-[#0A0A0A] underline decoration-[#0A0A0A] underline-offset-[3px] transition-opacity duration-200 hover:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] motion-reduce:transition-none"
    >
      Gunakan alamat email lain
    </button>
  </div>
);
