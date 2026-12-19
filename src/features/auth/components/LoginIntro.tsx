import React from "react";
import { NavLink } from "react-router-dom";
import { ROUTES } from "@/shared/constants/routes";
import { AUTH_TEXT_LINK_CLASS } from "./ui/authStyles";

interface LoginIntroProps {
  resetSuccess?: boolean;
}

export const LoginIntro: React.FC<LoginIntroProps> = ({
  resetSuccess = false,
}) => (
  <div className="mb-7">
    <h1 className="font-display text-[2.05rem] font-semibold leading-[1.05] tracking-[-0.045em] text-[#030303]">
      Masuk
    </h1>
    {resetSuccess && (
      <div
        role="status"
        className="mt-4 rounded-[8px] border border-[#c4ddb5] bg-[#f4f9f1] px-4 py-3 text-[13px] leading-[1.5] text-[#3d642b]"
      >
        Password berhasil diubah. Silakan masuk menggunakan password baru Anda.
      </div>
    )}
    <p className="mt-3 text-[14px] leading-[1.5] text-[#5f5f5f]">
      Baru di Teratur?{" "}
      <NavLink to={ROUTES.AUTH.REGISTER} className={AUTH_TEXT_LINK_CLASS}>
        Daftar gratis
      </NavLink>
    </p>
  </div>
);
