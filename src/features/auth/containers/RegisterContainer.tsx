import React from "react";
import { Seo } from "@/shared/ui/Seo";
import { ROUTES } from "@/shared/constants/routes";
import { useRegisterFlow } from "@/features/auth/hooks/useRegisterFlow";
import { RegisterMobileView } from "@/features/auth/components/RegisterMobileView";
import { RegisterDesktopView } from "@/features/auth/components/RegisterDesktopView";

export const RegisterContainer: React.FC = () => {
  const flow = useRegisterFlow();

  return (
    <>
      <Seo
        title="Daftar Akun Bisnis"
        description="Buat akun Teratur.Id dan mulai kelola kasir, stok, HPP, serta laporan keuangan bisnis Anda dalam satu platform."
        path={ROUTES.AUTH.REGISTER}
        noIndex
      />
      <RegisterMobileView flow={flow} />
      <RegisterDesktopView flow={flow} />
    </>
  );
};
