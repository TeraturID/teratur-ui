import React from "react";
import { Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { LoginBrandingPanel } from "./LoginBrandingPanel";
import {
  LoginFormFields,
  type LoginFormFieldsProps,
} from "./LoginFormFields";

type LoginDesktopViewProps = LoginFormFieldsProps;

export const LoginDesktopView: React.FC<LoginDesktopViewProps> = (props) => {
  return (
    <div className="hidden lg:grid w-full max-w-5xl mx-auto grid-cols-2 gap-0 rounded-3xl overflow-hidden shadow-2xl shadow-slate-200/60 bg-white">
      <LoginBrandingPanel />

      <div className="relative flex flex-col justify-center px-10 py-12">
        <Link
          to="/"
          className="absolute top-6 right-6 inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-[#84C163] transition-colors bg-white/90 px-4 py-2 rounded-full border border-slate-200/80 shadow-md hover:shadow-lg hover:border-[#84C163]/40"
        >
          <ChevronLeft className="w-4 h-4" /> Kembali
        </Link>

        <div className="mb-6">
          <h1 className="text-2xl font-bold text-black tracking-tight mb-1">
            Masuk Akun Pemilik Bisnis
          </h1>
          <p className="text-slate-500 text-sm">
            Masukkan email dan password Owner untuk mengakses Dashboard.
          </p>
        </div>

        <LoginFormFields {...props} inputVariant="desktop" />
      </div>
    </div>
  );
};
