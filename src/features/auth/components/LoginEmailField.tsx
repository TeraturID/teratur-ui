import React from "react";
import { Mail } from "lucide-react";

interface LoginEmailFieldProps {
  email: string;
  setEmail: (v: string) => void;
  isMobile: boolean;
}

export const LoginEmailField: React.FC<LoginEmailFieldProps> = ({
  email,
  setEmail,
  isMobile,
}) => {
  const id = isMobile ? "login-email-mobile" : "login-email-desktop";
  const inputClass = isMobile
    ? "w-full h-[52px] pl-5 pr-12 rounded-full border border-slate-200/80 text-slate-900 text-sm font-medium bg-white placeholder:text-slate-400 shadow-xs focus:outline-none focus:ring-4 focus:ring-[#84C163]/15 focus:border-[#84C163] transition-all"
    : "w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-slate-900 text-sm bg-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#84C163]/25 focus:border-[#84C163] transition-all";

  return (
    <div>
      <label
        htmlFor={id}
        className={
          isMobile
            ? "block text-[13px] font-semibold text-slate-700 mb-1.5 pl-1"
            : "block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5"
        }
      >
        {isMobile ? "Alamat Email" : "Email"}
      </label>
      <div className="relative flex items-center">
        {!isMobile && (
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
            <Mail className="w-4 h-4 text-slate-400" />
          </div>
        )}
        <input
          id={id}
          type="email"
          required
          autoComplete="email"
          className={inputClass}
          placeholder="owner@bisnisanda.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {isMobile && (
          <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
            <Mail className="w-5 h-5 text-slate-500" />
          </div>
        )}
      </div>
    </div>
  );
};
