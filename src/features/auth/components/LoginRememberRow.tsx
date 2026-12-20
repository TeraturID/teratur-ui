import React from "react";
import { NavLink } from "react-router-dom";
import { ROUTES } from "@/shared/constants/routes";
import { AuthCheckbox } from "./ui/AuthCheckbox";

interface LoginRememberRowProps {
  rememberMe: boolean;
  setRememberMe: (v: boolean) => void;
  isMobile: boolean;
}

export const LoginRememberRow: React.FC<LoginRememberRowProps> = ({
  rememberMe,
  setRememberMe,
  isMobile,
}) => (
  <div className="flex items-center justify-between gap-4 pb-1">
    <AuthCheckbox
      id={isMobile ? "login-remember-mobile" : "login-remember-desktop"}
      checked={rememberMe}
      onChange={setRememberMe}
    >
      Ingat saya
    </AuthCheckbox>
    <NavLink
      to={ROUTES.AUTH.FORGOT_PASSWORD}
      className="shrink-0 rounded-sm text-[12px] font-medium text-[#0A0A0A] underline decoration-[#0A0A0A] underline-offset-[3px] transition-opacity duration-200 hover:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] motion-reduce:transition-none"
    >
      Lupa password?
    </NavLink>
  </div>
);
