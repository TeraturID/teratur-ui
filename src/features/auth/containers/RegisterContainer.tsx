import React from "react";
import { Seo } from "@/shared/ui/Seo";
import { ROUTES } from "@/shared/constants/routes";
import { useMediaQuery } from "@/shared/hooks/useMediaQuery";
import { useRegisterFlow } from "@/features/auth/hooks/useRegisterFlow";
import { RegisterMobileView } from "@/features/auth/components/RegisterMobileView";
import { RegisterDesktopView } from "@/features/auth/components/RegisterDesktopView";

export const RegisterContainer: React.FC = () => {
  const flow = useRegisterFlow();
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  return (
    <>
      <Seo
        title="Daftar Akun Bisnis"
        description="Buat akun Teratur.Id dan mulai kelola kasir, stok, HPP, serta laporan keuangan bisnis Anda dalam satu platform."
        path={ROUTES.AUTH.REGISTER}
        noIndex
      />
      {isDesktop ? (
        <RegisterDesktopView flow={flow} />
      ) : (
        <RegisterMobileView flow={flow} />
      )}
    </>
  );
};
