import React from "react";
import { Mail, Phone, User } from "lucide-react";
import type { RegisterFormState } from "@/features/auth/types";
import { RegisterTextField } from "./RegisterTextField";

interface AccountIdentityFieldsProps {
  formData: RegisterFormState;
  setFormData: React.Dispatch<React.SetStateAction<RegisterFormState>>;
  isMobile: boolean;
}

export const AccountIdentityFields: React.FC<AccountIdentityFieldsProps> = ({
  formData,
  setFormData,
  isMobile,
}) => {
  return (
    <>
      <RegisterTextField
        label="Nama Lengkap"
        placeholder="Nama Anda"
        value={formData.fullName}
        onChange={(e) =>
          setFormData((prev) => ({ ...prev, fullName: e.target.value }))
        }
        isMobile={isMobile}
        icon={User}
        rightMobileIcon={User}
      />

      <RegisterTextField
        label={isMobile ? "Alamat Email" : "Email"}
        type="email"
        placeholder="nama@bisnisanda.com"
        value={formData.email}
        onChange={(e) =>
          setFormData((prev) => ({ ...prev, email: e.target.value }))
        }
        isMobile={isMobile}
        icon={Mail}
        rightMobileIcon={Mail}
      />

      <RegisterTextField
        label="Nomor Telepon"
        type="tel"
        placeholder="08123456789"
        value={formData.phone}
        onChange={(e) =>
          setFormData((prev) => ({ ...prev, phone: e.target.value }))
        }
        isMobile={isMobile}
        icon={Phone}
        rightMobileIcon={Phone}
      />
    </>
  );
};
