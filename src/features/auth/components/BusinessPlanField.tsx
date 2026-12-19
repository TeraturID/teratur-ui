import React from "react";
import { ChevronDown } from "lucide-react";
import type { RegisterFormState, RegisterPlan } from "@/features/auth/types";
import { BusinessField } from "./BusinessField";
import {
  REGISTER_SELECT_DESKTOP,
  REGISTER_SELECT_MOBILE,
} from "./registerStyles";

interface BusinessPlanFieldProps {
  formData: RegisterFormState;
  setFormData: React.Dispatch<React.SetStateAction<RegisterFormState>>;
  isMobile: boolean;
}

export const BusinessPlanField: React.FC<BusinessPlanFieldProps> = ({
  formData,
  setFormData,
  isMobile,
}) => {
  const sel = isMobile ? REGISTER_SELECT_MOBILE : REGISTER_SELECT_DESKTOP;

  return (
    <BusinessField label="Plan Bisnis" isMobile={isMobile}>
      <select
        value={formData.plan}
        onChange={(e) =>
          setFormData((prev) => ({
            ...prev,
            plan: e.target.value as RegisterPlan,
          }))
        }
        className={sel}
      >
        <option value="pro">Teratur Pro (Lengkap: Multi Outlet &amp; AI)</option>
        <option value="growth">Teratur Growth (Inventori &amp; COGS)</option>
        <option value="starter">Teratur Starter (Kasir Dasar)</option>
        <option value="free_trial">Free Trial 14 Hari</option>
      </select>
      {isMobile && (
        <ChevronDown className="w-4 h-4 text-slate-500 absolute right-4 pointer-events-none" />
      )}
    </BusinessField>
  );
};
