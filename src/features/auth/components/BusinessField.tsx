import React from "react";
import { REGISTER_LABEL_DESKTOP, REGISTER_LABEL_MOBILE } from "./registerStyles";

interface BusinessFieldProps {
  label: string;
  isMobile: boolean;
  children: React.ReactNode;
}

export const BusinessField: React.FC<BusinessFieldProps> = ({
  label,
  isMobile,
  children,
}) => {
  return (
    <div>
      <label
        className={isMobile ? REGISTER_LABEL_MOBILE : REGISTER_LABEL_DESKTOP}
      >
        {label}
      </label>
      <div className="relative flex items-center">{children}</div>
    </div>
  );
};
