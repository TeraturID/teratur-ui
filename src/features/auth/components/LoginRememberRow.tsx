import React from "react";
import { NavLink } from "react-router-dom";

interface LoginRememberRowProps {
  rememberMe: boolean;
  setRememberMe: (v: boolean) => void;
  isMobile: boolean;
}

export const LoginRememberRow: React.FC<LoginRememberRowProps> = ({
  rememberMe,
  setRememberMe,
  isMobile,
}) => {
  return (
    <div
      className={`flex items-center justify-between ${
        isMobile ? "pt-1 pb-2 px-1" : "pt-0.5 pb-1"
      }`}
    >
      <div className="inline-flex items-center gap-2.5 select-none">
        <button
          type="button"
          role="switch"
          aria-checked={rememberMe}
          onClick={() => setRememberMe(!rememberMe)}
          className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-[#84C163]/30 ${
            rememberMe ? "bg-[#84C163]" : "bg-slate-300"
          }`}
        >
          <span
            className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
              rememberMe ? "translate-x-5" : "translate-x-0"
            }`}
          />
        </button>
        <span
          onClick={() => setRememberMe(!rememberMe)}
          className={`cursor-pointer font-medium text-slate-600 ${
            isMobile ? "text-xs" : "text-sm"
          }`}
        >
          {isMobile ? "Ingat Saya" : "Ingat Saya "}
        </span>
      </div>

      <NavLink
        to="/forgot-password"
        className={`font-bold text-[#558637] hover:text-[#84C163] transition-colors ${
          isMobile ? "text-xs" : "text-xs hover:underline"
        }`}
      >
        Lupa Password?
      </NavLink>
    </div>
  );
};
