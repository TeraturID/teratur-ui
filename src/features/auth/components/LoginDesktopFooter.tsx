import React from "react";
import { NavLink } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";

export const LoginDesktopFooter: React.FC = () => {
  return (
    <>
      <div className="flex items-center gap-4 my-5">
        <hr className="flex-1 border-slate-100" />
        <span className="text-xs text-slate-400 font-medium">atau</span>
        <hr className="flex-1 border-slate-100" />
      </div>

      <p className="text-center text-sm text-slate-500">
        Belum punya akun?{" "}
        <NavLink
          to={ROUTES.AUTH.REGISTER}
          className="text-[#84C163] font-semibold hover:underline"
        >
          Daftar sekarang gratis
        </NavLink>
      </p>

      <div className="mt-6 flex items-center justify-center gap-1.5 text-xs text-slate-400">
        <ShieldCheck className="w-3.5 h-3.5 text-[#84C163]" />
        Terenkripsi SSL 256-bit. Data Anda aman bersama kami.
      </div>
    </>
  );
};
