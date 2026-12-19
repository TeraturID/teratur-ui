import React from "react";
import { Eye, EyeOff } from "lucide-react";

interface PasswordVisibilityToggleProps {
  visible: boolean;
  onToggle: () => void;
  isMobile: boolean;
  ariaLabel: string;
}

export const PasswordVisibilityToggle: React.FC<
  PasswordVisibilityToggleProps
> = ({ visible, onToggle, isMobile, ariaLabel }) => {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`absolute inset-y-0 right-0 flex items-center transition-colors cursor-pointer focus:outline-none ${
        isMobile
          ? "pr-4 text-[#558637] hover:text-[#84C163]"
          : "pr-3.5 text-slate-400 hover:text-slate-600"
      }`}
      aria-label={ariaLabel}
    >
      {visible ? (
        <Eye className={isMobile ? "w-5 h-5" : "w-4 h-4"} />
      ) : (
        <EyeOff className={isMobile ? "w-5 h-5" : "w-4 h-4"} />
      )}
    </button>
  );
};
