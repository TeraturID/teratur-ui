import React from "react";
import { Seo } from "@/shared/ui/Seo";
import { ROUTES } from "@/shared/constants/routes";
import { useLoginForm } from "@/features/auth/hooks/useLoginForm";
import { LoginMobileView } from "@/features/auth/components/LoginMobileView";
import { LoginDesktopView } from "@/features/auth/components/LoginDesktopView";

export const LoginContainer: React.FC = () => {
  const sharedProps = useLoginForm();

  return (
    <>
      <Seo
        title="Masuk ke Dashboard"
        description="Masuk ke dashboard Teratur.Id untuk memantau penjualan, stok, dan laporan keuangan bisnis Anda."
        path={ROUTES.AUTH.LOGIN}
        noIndex
      />
      <LoginMobileView {...sharedProps} />
      <LoginDesktopView {...sharedProps} />
    </>
  );
};
