import React from "react";

interface ProfileSectionProps {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}

export const ProfileSection: React.FC<ProfileSectionProps> = ({
  icon,
  title,
  subtitle,
  children,
  action,
}) => (
  <div className="bg-white rounded-2xl border border-[#E9EDF3] shadow-sm overflow-hidden">
    <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-[#F1F5F9]">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-[#F8FAFC] rounded-xl text-[#337DBC]">{icon}</div>
        <div>
          <h3 className="text-sm font-bold text-[#1E293B]">{title}</h3>
          {subtitle && (
            <p className="text-xs text-[#94A3B8] mt-0.5">{subtitle}</p>
          )}
        </div>
      </div>
      {action}
    </div>
    <div className="p-5 sm:p-6">{children}</div>
  </div>
);
