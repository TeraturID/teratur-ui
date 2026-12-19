import React from "react";

interface ProfileInfoFieldProps {
  label: string;
  value: string;
  icon?: React.ReactNode;
}

export const ProfileInfoField: React.FC<ProfileInfoFieldProps> = ({
  label,
  value,
  icon,
}) => (
  <div className="flex items-start gap-3">
    {icon && <div className="mt-0.5 text-[#94A3B8] shrink-0">{icon}</div>}
    <div className="min-w-0">
      <p className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-wide mb-0.5">
        {label}
      </p>
      <p className="text-sm font-semibold text-[#334155] truncate">{value}</p>
    </div>
  </div>
);
