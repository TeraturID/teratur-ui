import React from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/shared/constants/routes";
import { useMediaQuery } from "@/shared/hooks/useMediaQuery";
import { AuthBrand } from "./ui/AuthBrand";
import { AuthLegalNote } from "./ui/AuthLegalNote";
import { LoginBrandingPanel } from "./LoginBrandingPanel";

const BACK_LINK_CLASS =
  "rounded-sm text-[13px] font-medium text-[#525252] underline-offset-4 transition-colors duration-200 hover:text-[#0A0A0A] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] motion-reduce:transition-none";

interface PasswordRecoveryLayoutProps {
  children: React.ReactNode;
}

export const PasswordRecoveryLayout: React.FC<PasswordRecoveryLayoutProps> = ({
  children,
}) => {
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  if (isDesktop) {
    return (
      <div className="min-h-dvh bg-white lg:grid lg:grid-cols-2">
        <section className="flex min-h-dvh flex-col px-10 py-10 xl:px-16 xl:py-12">
          <div className="flex items-center justify-between gap-4">
            <AuthBrand />
            <Link to={ROUTES.AUTH.LOGIN} className={BACK_LINK_CLASS}>
              Kembali ke halaman masuk
            </Link>
          </div>

          <div className="flex flex-1 items-center py-10">
            <div className="w-full max-w-[588px]">
              {children}
              <AuthLegalNote className="mt-8">
                Terenkripsi SSL 256-bit. Data Anda aman bersama kami.
              </AuthLegalNote>
            </div>
          </div>
        </section>

        <LoginBrandingPanel />
      </div>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col bg-white px-6 pb-10 pt-6">
      <div className="flex items-center justify-between gap-4">
        <AuthBrand />
        <Link to={ROUTES.AUTH.LOGIN} className={BACK_LINK_CLASS}>
          Masuk
        </Link>
      </div>
      <div className="flex flex-1 flex-col justify-center py-8">
        <div className="mx-auto w-full max-w-[420px]">
          {children}
          <AuthLegalNote className="mt-7">
            Terenkripsi SSL 256-bit. Data Anda aman bersama kami.
          </AuthLegalNote>
        </div>
      </div>
    </div>
  );
};
