import React from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/shared/constants/routes";
import {
  AUTH_BUTTON_PRIMARY_CLASS,
  AUTH_BUTTON_SECONDARY_CLASS,
} from "./ui/authStyles";

interface ResetPasswordInvalidStateProps {
  message: string;
}

export const ResetPasswordInvalidState: React.FC<
  ResetPasswordInvalidStateProps
> = ({ message }) => (
  <div role="alert">
    <h1 className="font-display text-[2.05rem] font-semibold leading-[1.05] tracking-[-0.045em] text-[#0A0A0A]">
      Tautan tidak valid
    </h1>
    <p className="mt-3 text-[14px] leading-[1.55] text-[#525252]">{message}</p>

    <div className="mt-7 space-y-3">
      <Link
        to={ROUTES.AUTH.FORGOT_PASSWORD}
        className={AUTH_BUTTON_PRIMARY_CLASS}
      >
        Minta tautan baru
      </Link>
      <Link
        to={ROUTES.AUTH.LOGIN}
        className={AUTH_BUTTON_SECONDARY_CLASS}
      >
        Kembali ke halaman masuk
      </Link>
    </div>
  </div>
);
