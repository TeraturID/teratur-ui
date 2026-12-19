import React from "react";
import type { RegisterFormState } from "@/features/auth/types";
import { AuthSelectField, AuthTextField } from "./ui/AuthField";

interface BusinessIdentityFieldsProps {
  formData: RegisterFormState;
  setFormData: React.Dispatch<React.SetStateAction<RegisterFormState>>;
  isMobile: boolean;
}

export const BusinessIdentityFields: React.FC<
  BusinessIdentityFieldsProps
> = ({ formData, setFormData, isMobile }) => {
  const suffix = isMobile ? "mobile" : "desktop";

  return (
    <>
      <AuthTextField
        id={`register-business-name-${suffix}`}
        label="Nama bisnis / toko"
        placeholder="Nama bisnis / toko"
        autoComplete="organization"
        value={formData.businessName}
        onChange={(event) =>
          setFormData((prev) => ({
            ...prev,
            businessName: event.target.value,
          }))
        }
      />

      <div className={isMobile ? "space-y-4" : "grid grid-cols-2 gap-3"}>
        <AuthSelectField
          id={`register-business-type-${suffix}`}
          label="Tipe bisnis"
          value={formData.businessType}
          onChange={(event) =>
            setFormData((prev) => ({
              ...prev,
              businessType: event.target
                .value as RegisterFormState["businessType"],
            }))
          }
        >
          <option value="restaurant">Restaurant / Kafe</option>
          <option value="retail">Retail / Minimarket</option>
          <option value="service">Jasa / Service</option>
        </AuthSelectField>

        <AuthSelectField
          id={`register-country-${suffix}`}
          label="Negara"
          value={formData.country}
          onChange={(event) =>
            setFormData((prev) => ({ ...prev, country: event.target.value }))
          }
        >
          <option value="Indonesia">Indonesia</option>
          <option value="Singapura">Singapura</option>
        </AuthSelectField>
      </div>
    </>
  );
};
