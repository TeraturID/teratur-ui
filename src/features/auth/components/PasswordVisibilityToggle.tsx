import React from "react";

interface PasswordVisibilityToggleProps {
  visible: boolean;
  onToggle: () => void;
  ariaLabel: string;
}

export const PasswordVisibilityToggle: React.FC<
  PasswordVisibilityToggleProps
> = ({ visible, onToggle, ariaLabel }) => (
  <button
    type="button"
    onClick={onToggle}
    aria-label={ariaLabel}
    aria-pressed={visible}
    className="rounded-sm text-[12px] font-medium leading-none text-[#5f5f5f] underline-offset-[3px] transition-colors duration-200 hover:text-[#030303] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#030303] motion-reduce:transition-none"
  >
    {visible ? "Sembunyikan" : "Tampilkan"}
  </button>
);
