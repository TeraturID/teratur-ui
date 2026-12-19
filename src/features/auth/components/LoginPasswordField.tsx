import React from "react";
import { Eye, EyeOff, Lock } from "lucide-react";

interface LoginPasswordFieldProps {
  password: string;
  setPassword: (v: string) => void;
  showPassword: boolean;
  setShowPassword: (v: boolean) => void;
  isMobile: boolean;
}

export const LoginPasswordField: React.FC<LoginPasswordFieldProps> = ({
  password,
  setPassword,
  showPassword,
  setShowPassword,
  isMobile,
}) => {
  const id = isMobile ? "login-password-mobile" : "login-password-desktop";
  const inputClass = isMobile
    ? "w-full h-[52px] pl-5 pr-12 rounded-full border border-slate-200/80 text-slate-900 text-sm font-medium bg-white placeholder:text-slate-400 shadow-xs focus:outline-none focus:ring-4 focus:ring-[#84C163]/15 focus:border-[#84C163] transition-all"
    : "w-full pl-10 pr-12 py-3 rounded-xl border border-slate-200 text-slate-900 text-sm bg-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#84C163]/25 focus:border-[#84C163] transition-all";

  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <label
          htmlFor={id}
          className={
            isMobile
              ? "block text-[13px] font-semibold text-slate-700 pl-1"
              : "block text-xs font-semibold text-slate-500 uppercase tracking-wider"
          }
        >
          Password
        </label>
      </div>
      <div className="relative flex items-center">
        {!isMobile && (
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
            <Lock className="w-4 h-4 text-slate-400" />
          </div>
        )}
        <input
          id={id}
          type={showPassword ? "text" : "password"}
          required
          autoComplete="current-password"
          className={inputClass}
          placeholder={isMobile ? "••••••••" : "Masukkan password Anda"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className={`absolute inset-y-0 right-0 flex items-center transition-colors focus:outline-none ${
            isMobile
              ? "pr-4 text-[#558637] hover:text-[#84C163]"
              : "pr-3.5 text-slate-400 hover:text-slate-600"
          }`}
          aria-label="Toggle password visibility"
        >
          {showPassword ? (
            <Eye className={isMobile ? "w-5 h-5" : "w-4 h-4"} />
          ) : (
            <EyeOff className={isMobile ? "w-5 h-5" : "w-4 h-4"} />
          )}
        </button>
      </div>
    </div>
  );
};
