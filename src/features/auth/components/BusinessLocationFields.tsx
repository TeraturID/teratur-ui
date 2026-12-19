import React from "react";
import type { RegisterFormState } from "@/features/auth/types";
import { AuthTextField } from "./ui/AuthField";

interface BusinessLocationFieldsProps {
  formData: RegisterFormState;
  setFormData: React.Dispatch<React.SetStateAction<RegisterFormState>>;
  isMobile: boolean;
}

export const BusinessLocationFields: React.FC<
  BusinessLocationFieldsProps
> = ({ formData, setFormData, isMobile }) => {
  const suffix = isMobile ? "mobile" : "desktop";

  return (
    <div className={isMobile ? "space-y-4" : "grid grid-cols-2 gap-3"}>
      <AuthTextField
        id={`register-province-${suffix}`}
        label="Provinsi"
        placeholder="Provinsi"
        floatingLabel
        autoComplete="address-level1"
        value={formData.province}
        onChange={(event) =>
          setFormData((prev) => ({ ...prev, province: event.target.value }))
        }
      />
      <AuthTextField
        id={`register-city-${suffix}`}
        label="Kota"
        placeholder="Kota"
        floatingLabel
        autoComplete="address-level2"
        value={formData.city}
        onChange={(event) =>
          setFormData((prev) => ({ ...prev, city: event.target.value }))
        }
      />
    </div>
  );
};
