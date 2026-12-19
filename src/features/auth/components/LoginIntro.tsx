import React from "react";
import { NavLink } from "react-router-dom";
import { ROUTES } from "@/shared/constants/routes";
import { AUTH_TEXT_LINK_CLASS } from "./ui/authStyles";

export const LoginIntro: React.FC = () => (
  <div className="mb-7">
    <h1 className="font-display text-[2.05rem] font-semibold leading-[1.05] tracking-[-0.045em] text-[#030303]">
      Masuk
    </h1>
    <p className="mt-3 text-[14px] leading-[1.5] text-[#5f5f5f]">
      Baru di Teratur?{" "}
      <NavLink to={ROUTES.AUTH.REGISTER} className={AUTH_TEXT_LINK_CLASS}>
        Daftar gratis
      </NavLink>
    </p>
  </div>
);
