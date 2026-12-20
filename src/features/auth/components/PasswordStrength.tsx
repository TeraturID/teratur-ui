import React, { useMemo } from "react";

interface PasswordStrengthProps {
  password: string;
}

const getStrength = (password: string) => {
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^a-zA-Z0-9]/.test(password)) score++;

  if (score <= 2) {
    return {
      label: "Lemah",
      color: "text-[#b42318]",
      barColor: "bg-[#b42318]",
      segments: 1,
    };
  }
  if (score <= 4) {
    return {
      label: "Sedang",
      color: "text-[#92400E]",
      barColor: "bg-[#D97706]",
      segments: 2,
    };
  }
  return {
    label: "Kuat",
    color: "text-[#1D7F0E]",
    barColor: "bg-[#1D7F0E]",
    segments: 3,
  };
};

export const PasswordStrength: React.FC<PasswordStrengthProps> = ({
  password,
}) => {
  const strength = useMemo(() => getStrength(password), [password]);

  if (!password) return null;

  return (
    <div className="mt-2">
      <p className={`text-[11px] font-medium leading-none ${strength.color}`}>
        Kekuatan password: {strength.label}
      </p>
      <div className="mt-2 grid grid-cols-3 gap-1">
        {[1, 2, 3].map((segment) => (
          <span
            key={segment}
            className={`h-[3px] rounded-full transition-colors duration-300 motion-reduce:transition-none ${
              segment <= strength.segments
                ? strength.barColor
                : "bg-[#E2E2E2]"
            }`}
          />
        ))}
      </div>
    </div>
  );
};
