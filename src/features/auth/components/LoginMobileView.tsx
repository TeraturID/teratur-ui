import React from "react";
import { AuthBrand } from "./ui/AuthBrand";
import { AuthLegalNote } from "./ui/AuthLegalNote";
import { LoginIntro } from "./LoginIntro";
import {
  LoginFormFields,
  type LoginFormFieldsProps,
} from "./LoginFormFields";

interface LoginMobileViewProps extends LoginFormFieldsProps {
  resetSuccess?: boolean;
}

export const LoginMobileView: React.FC<LoginMobileViewProps> = ({
  resetSuccess,
  ...props
}) => (
  <div className="flex min-h-dvh flex-col bg-white px-6 pb-10 pt-6 lg:hidden">
    <AuthBrand />
    <div className="flex flex-1 flex-col justify-center py-8">
      <div className="mx-auto w-full max-w-[420px]">
        <LoginIntro resetSuccess={resetSuccess} />
        <LoginFormFields {...props} inputVariant="mobile" />
        <AuthLegalNote className="mt-7">
          Terenkripsi SSL 256-bit. Data Anda aman bersama kami.
        </AuthLegalNote>
      </div>
    </div>
  </div>
);
