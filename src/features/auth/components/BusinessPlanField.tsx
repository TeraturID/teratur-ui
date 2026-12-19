import React from "react";
import type { RegisterFormState, RegisterPlan } from "@/features/auth/types";
import { AuthSelectField } from "./ui/AuthField";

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
  const suffix = isMobile ? "mobile" : "desktop";

  return (
    <AuthSelectField
      id={`register-plan-${suffix}`}
      label="Plan bisnis"
      value={formData.plan}
      onChange={(event) =>
        setFormData((prev) => ({
          ...prev,
          plan: event.target.value as RegisterPlan,
        }))
      }
    >
      <option value="pro">Teratur Pro (Lengkap: Multi Outlet &amp; AI)</option>
      <option value="growth">Teratur Growth (Inventori &amp; COGS)</option>
      <option value="starter">Teratur Starter (Kasir Dasar)</option>
      <option value="free_trial">Free Trial 14 Hari</option>
    </AuthSelectField>
  );
};
