import React from "react";
import type { LucideIcon } from "lucide-react";

interface RegisterTextFieldProps {
  label: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  isMobile: boolean;
  icon?: LucideIcon;
  rightMobileIcon?: LucideIcon;
  trailing?: React.ReactNode;
  inputClassName?: string;
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  maxLength?: number;
}

export const RegisterTextField: React.FC<RegisterTextFieldProps> = ({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  isMobile,
  icon: Icon,
  rightMobileIcon: RightMobileIcon,
  trailing,
  inputClassName = "",
  autoComplete,
  inputMode,
  maxLength,
}) => {
  const base = isMobile
    ? "w-full h-[52px] pl-5 rounded-full border border-slate-200/80 text-slate-900 text-sm font-medium bg-white placeholder:text-slate-400 shadow-xs focus:outline-none focus:ring-4 focus:ring-[#84C163]/15 focus:border-[#84C163] transition-all"
    : "w-full py-3 rounded-xl border border-slate-200 text-slate-900 text-sm bg-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#84C163]/25 focus:border-[#84C163] transition-all";
  const padding = isMobile
    ? trailing || RightMobileIcon
      ? " pr-12"
      : " pr-4"
    : trailing
      ? " pl-10 pr-11"
      : " pl-10 pr-4";

  return (
    <div>
      <label
        className={
          isMobile
            ? "block text-[13px] font-semibold text-slate-700 mb-1.5 pl-1"
            : "block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5"
        }
      >
        {label}
      </label>
      <div className="relative flex items-center">
        {!isMobile && Icon && (
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
            <Icon className="w-4 h-4 text-slate-400" />
          </div>
        )}
        <input
          type={type}
          required
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          inputMode={inputMode}
          maxLength={maxLength}
          className={`${base}${padding} ${inputClassName}`}
        />
        {trailing}
        {isMobile && RightMobileIcon && (
          <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
            <RightMobileIcon className="w-5 h-5 text-slate-500" />
          </div>
        )}
      </div>
    </div>
  );
};
