import React from "react";
import { Link } from "react-router-dom";
import { AuthBrand } from "./ui/AuthBrand";
import { AuthLegalNote } from "./ui/AuthLegalNote";
import { LoginIntro } from "./LoginIntro";
import { LoginBrandingPanel } from "./LoginBrandingPanel";
import {
  LoginFormFields,
  type LoginFormFieldsProps,
} from "./LoginFormFields";

interface LoginDesktopViewProps extends LoginFormFieldsProps {
  resetSuccess?: boolean;
}

export const LoginDesktopView: React.FC<LoginDesktopViewProps> = ({
  resetSuccess,
  ...props
}) => (
  <div className="hidden min-h-dvh bg-white lg:grid lg:grid-cols-2">
    <section className="flex min-h-dvh flex-col px-10 py-10 xl:px-16 xl:py-12">
      <div className="flex items-center justify-between gap-4">
        <AuthBrand />
        <Link
          to="/"
          className="rounded-sm text-[13px] font-medium text-[#5f5f5f] underline-offset-4 transition-colors duration-200 hover:text-[#030303] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#030303] motion-reduce:transition-none"
        >
          Kembali ke beranda
        </Link>
      </div>

      <div className="flex flex-1 items-center py-10">
        <div className="w-full max-w-[588px]">
          <LoginIntro resetSuccess={resetSuccess} />
          <LoginFormFields {...props} inputVariant="desktop" />
          <AuthLegalNote className="mt-8">
            Terenkripsi SSL 256-bit. Data Anda aman bersama kami.
          </AuthLegalNote>
        </div>
      </div>
    </section>

    <LoginBrandingPanel />
  </div>
);
