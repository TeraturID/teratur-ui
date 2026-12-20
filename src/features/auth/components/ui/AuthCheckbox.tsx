import React from "react";

interface AuthCheckboxProps {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: React.ReactNode;
  className?: string;
}

export const AuthCheckbox: React.FC<AuthCheckboxProps> = ({
  id,
  checked,
  onChange,
  children,
  className = "",
}) => (
  <label
    htmlFor={id}
    className={`flex cursor-pointer items-start gap-3 text-[12px] leading-[1.55] text-[#525252] ${className}`}
  >
    <span className="relative mt-[2px] flex h-[18px] w-[18px] shrink-0">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="peer absolute inset-0 z-10 m-0 h-full w-full cursor-pointer opacity-0"
      />
      <span className="flex h-full w-full items-center justify-center rounded-[3px] border border-[#A3A3A3] bg-white transition-colors duration-150 peer-checked:border-[#0066FF] peer-checked:bg-[#0066FF] peer-checked:[&_svg]:opacity-100 peer-focus-visible:ring-2 peer-focus-visible:ring-[#0066FF]/20 peer-focus-visible:ring-offset-2 motion-reduce:transition-none">
        <svg
          aria-hidden="true"
          viewBox="0 0 12 10"
          className="h-[8px] w-[10px] text-white opacity-0 transition-opacity duration-150 motion-reduce:transition-none"
          fill="none"
        >
          <path
            d="M1 5.2 4.2 8.4 11 1.6"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </span>
    <span className="min-w-0">{children}</span>
  </label>
);
