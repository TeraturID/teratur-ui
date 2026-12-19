import React, { useMemo } from "react";

interface PasswordStrengthProps {
  password: string;
  isMobile?: boolean;
}

const getStrength = (password: string) => {
  if (!password) {
    return { score: 0, label: "", color: "", barColor: "", percentage: 0 };
  }
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^a-zA-Z0-9]/.test(password)) score++;

  const map =
    score <= 2
      ? { label: "Lemah", color: "text-red-500", barColor: "bg-red-500" }
      : score <= 4
        ? { label: "Sedang", color: "text-yellow-500", barColor: "bg-yellow-500" }
        : { label: "Kuat", color: "text-[#84C163]", barColor: "bg-[#84C163]" };

  return { score, ...map, percentage: Math.min((score / 6) * 100, 100) };
};

export const PasswordStrength: React.FC<PasswordStrengthProps> = ({
  password,
  isMobile = false,
}) => {
  const strength = useMemo(() => getStrength(password), [password]);

  if (!password) return null;

  return (
    <div className={`mt-2 space-y-1.5 ${isMobile ? "px-2" : ""}`}>
      <div className="flex items-center justify-between text-xs">
        <span className={`font-semibold ${strength.color}`}>
          Kekuatan: {strength.label}
        </span>
        <span className="text-slate-400 text-[10px]">{strength.score}/6</span>
      </div>
      <div className="w-full h-1.5 bg-slate-200/80 rounded-full overflow-hidden">
        <div
          className={`h-full transition-all duration-500 rounded-full ${strength.barColor}`}
          style={{ width: `${strength.percentage}%` }}
        />
      </div>
      <p className="text-[11px] text-slate-400">
        Minimal 8 karakter, kombinasi huruf &amp; angka.
      </p>
    </div>
  );
};
