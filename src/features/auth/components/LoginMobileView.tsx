import React from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { IloveTeraturLogo } from "@/shared/assets";
import { ROUTES } from "@/shared/constants/routes";
import {
  LoginFormFields,
  type LoginFormFieldsProps,
} from "./LoginFormFields";

type LoginMobileViewProps = LoginFormFieldsProps;

export const LoginMobileView: React.FC<LoginMobileViewProps> = (props) => {
  return (
    <div className="lg:hidden relative min-h-dvh w-full bg-[#F5F7F8] flex flex-col justify-between px-6 pt-6 pb-8 overflow-x-hidden">
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-[#84C163]/25 via-[#84C163]/10 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col">
        <div className="flex items-center justify-between mb-8">
          <Link
            to="/"
            aria-label="Kembali"
            className="w-11 h-11 rounded-full bg-white shadow-sm border border-slate-100 flex items-center justify-center text-slate-800 hover:bg-slate-50 active:scale-95 transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>

          <Link to="/" className="flex items-center gap-2">
            <img
              src={IloveTeraturLogo}
              alt="Teratur logo"
              className="h-7 w-7 object-contain"
            />
            <span className="text-base font-extrabold text-slate-900 tracking-tight">
              Teratur.<span className="text-[#84C163]">ID</span>
            </span>
          </Link>
        </div>

        <div className="mb-7">
          <h1 className="text-[26px] font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <span>Selamat Datang</span>
            <span className="text-2xl" role="img" aria-label="wave">
              👋
            </span>
          </h1>
          <p className="text-sm text-slate-500 mt-1.5 leading-relaxed">
            Silakan masukkan email &amp; password Anda untuk mengakses
            dashboard bisnis.
          </p>
        </div>

        <LoginFormFields {...props} inputVariant="mobile" />
      </div>

      <div className="relative z-10 pt-10 text-center space-y-3">
        <p className="text-xs text-slate-600 font-medium">
          Belum punya akun?{" "}
          <NavLink
            to={ROUTES.AUTH.REGISTER}
            className="font-bold text-[#558637] hover:text-[#84C163] transition-colors"
          >
            Daftar sekarang gratis
          </NavLink>
        </p>

        <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
          <ShieldCheck className="w-3.5 h-3.5 text-[#84C163]" />
          <span>Terenkripsi SSL 256-bit</span>
        </div>
      </div>
    </div>
  );
};
