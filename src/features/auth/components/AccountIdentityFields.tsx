import React from "react";
import type { RegisterFormState } from "@/features/auth/types";
import { AuthTextField } from "./ui/AuthField";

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
  const suffix = isMobile ? "mobile" : "desktop";

  return (
    <>
      <AuthTextField
        id={`register-name-${suffix}`}
        label="Nama lengkap"
        placeholder="Nama lengkap"
        autoComplete="name"
        value={formData.fullName}
        onChange={(event) =>
          setFormData((prev) => ({ ...prev, fullName: event.target.value }))
        }
      />
      <AuthTextField
        id={`register-email-${suffix}`}
        label="Email"
        type="email"
        placeholder="Email"
        autoComplete="email"
        value={formData.email}
        onChange={(event) =>
          setFormData((prev) => ({ ...prev, email: event.target.value }))
        }
      />
      <AuthTextField
        id={`register-phone-${suffix}`}
        label="Nomor telepon"
        type="tel"
        placeholder="Nomor telepon"
        autoComplete="tel"
        inputMode="tel"
        value={formData.phone}
        onChange={(event) =>
          setFormData((prev) => ({ ...prev, phone: event.target.value }))
        }
      />
    </>
  );
};
