import React from "react";
import { Building2, ChevronDown } from "lucide-react";
import type { RegisterFormState } from "@/features/auth/types";
import { BusinessField } from "./BusinessField";
import {
  REGISTER_INPUT_DESKTOP,
  REGISTER_INPUT_MOBILE,
  REGISTER_SELECT_DESKTOP,
  REGISTER_SELECT_MOBILE,
} from "./registerStyles";

interface BusinessIdentityFieldsProps {
  formData: RegisterFormState;
  setFormData: React.Dispatch<React.SetStateAction<RegisterFormState>>;
  isMobile: boolean;
}

export const BusinessIdentityFields: React.FC<
  BusinessIdentityFieldsProps
> = ({ formData, setFormData, isMobile }) => {
  const inp = isMobile ? REGISTER_INPUT_MOBILE : REGISTER_INPUT_DESKTOP;
  const sel = isMobile ? REGISTER_SELECT_MOBILE : REGISTER_SELECT_DESKTOP;

  return (
    <>
      <BusinessField label="Nama Bisnis / Toko" isMobile={isMobile}>
        <input
          type="text"
          required
          placeholder="e.g. Kopi Teratur Braga"
          value={formData.businessName}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, businessName: e.target.value }))
          }
          className={inp}
        />
        {isMobile && (
          <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
            <Building2 className="w-5 h-5 text-slate-500" />
          </div>
        )}
      </BusinessField>

      <div className={isMobile ? "space-y-4" : "grid grid-cols-2 gap-3"}>
        <BusinessField label="Tipe Bisnis" isMobile={isMobile}>
          <select
            value={formData.businessType}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                businessType: e.target.value as RegisterFormState["businessType"],
              }))
            }
            className={sel}
          >
            <option value="restaurant">Restaurant / Kafe</option>
            <option value="retail">Retail / Minimarket</option>
            <option value="service">Jasa / Service</option>
          </select>
          {isMobile && (
            <ChevronDown className="w-4 h-4 text-slate-500 absolute right-4 pointer-events-none" />
          )}
        </BusinessField>

        <BusinessField label="Negara" isMobile={isMobile}>
          <select
            value={formData.country}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, country: e.target.value }))
            }
            className={sel}
          >
            <option value="Indonesia">Indonesia</option>
            <option value="Singapura">Singapura</option>
          </select>
          {isMobile && (
            <ChevronDown className="w-4 h-4 text-slate-500 absolute right-4 pointer-events-none" />
          )}
        </BusinessField>
      </div>
    </>
  );
};
