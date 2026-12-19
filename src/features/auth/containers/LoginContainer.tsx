import React from "react";
import { useLocation } from "react-router-dom";
import { Seo } from "@/shared/ui/Seo";
import { ROUTES } from "@/shared/constants/routes";
import { useMediaQuery } from "@/shared/hooks/useMediaQuery";
import { useLoginForm } from "@/features/auth/hooks/useLoginForm";
import { LoginMobileView } from "@/features/auth/components/LoginMobileView";
import { LoginDesktopView } from "@/features/auth/components/LoginDesktopView";

export const LoginContainer: React.FC = () => {
  const sharedProps = useLoginForm();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const location = useLocation();
  const resetSuccess = Boolean(
    (location.state as { resetSuccess?: boolean } | null)?.resetSuccess,
  );

  return (
    <>
      <Seo
        title="Masuk ke Dashboard"
        description="Masuk ke dashboard Teratur.Id untuk memantau penjualan, stok, dan laporan keuangan bisnis Anda."
        path={ROUTES.AUTH.LOGIN}
        noIndex
      />
      {isDesktop ? (
        <LoginDesktopView {...sharedProps} resetSuccess={resetSuccess} />
      ) : (
        <LoginMobileView {...sharedProps} resetSuccess={resetSuccess} />
      )}
    </>
  );
};
