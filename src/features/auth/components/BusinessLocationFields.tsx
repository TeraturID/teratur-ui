import React from "react";
import { MapPin } from "lucide-react";
import type { RegisterFormState } from "@/features/auth/types";
import { BusinessField } from "./BusinessField";
import {
  REGISTER_INPUT_DESKTOP,
  REGISTER_INPUT_MOBILE,
} from "./registerStyles";

interface BusinessLocationFieldsProps {
  formData: RegisterFormState;
  setFormData: React.Dispatch<React.SetStateAction<RegisterFormState>>;
  isMobile: boolean;
}

export const BusinessLocationFields: React.FC<
  BusinessLocationFieldsProps
> = ({ formData, setFormData, isMobile }) => {
  const inp = isMobile ? REGISTER_INPUT_MOBILE : REGISTER_INPUT_DESKTOP;

  return (
    <>
      <BusinessField label="Provinsi" isMobile={isMobile}>
        <input
          type="text"
          required
          placeholder="e.g. Jawa Barat"
          value={formData.province}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, province: e.target.value }))
          }
          className={inp}
        />
        {isMobile && (
          <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
            <MapPin className="w-5 h-5 text-slate-500" />
          </div>
        )}
      </BusinessField>

      <BusinessField label="Kota" isMobile={isMobile}>
        <input
          type="text"
          required
          placeholder="e.g. Bandung"
          value={formData.city}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, city: e.target.value }))
          }
          className={inp}
        />
        {isMobile && (
          <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
            <MapPin className="w-5 h-5 text-slate-500" />
          </div>
        )}
      </BusinessField>
    </>
  );
};
