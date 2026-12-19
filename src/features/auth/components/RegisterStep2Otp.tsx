import React, { useRef } from "react";
import { Mail, ArrowRight } from "lucide-react";

interface RegisterStep2OtpProps {
  otp: string[];
  setOtp: React.Dispatch<React.SetStateAction<string[]>>;
  onVerify: () => void;
  onResend: () => void;
  isVerifying: boolean;
  isResending: boolean;
  email: string;
  variant?: "mobile" | "desktop";
}

export const RegisterStep2Otp: React.FC<RegisterStep2OtpProps> = ({
  otp,
  setOtp,
  onVerify,
  onResend,
  isVerifying,
  isResending,
  email,
  variant = "mobile",
}) => {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const isMobile = variant === "mobile";

  const handleChange = (index: number, value: string) => {
    if (value && !/^\d$/.test(value)) return;
    const next = [...otp];
    next[index] = value;
    setOtp(next);
    if (value && index < 5) inputRefs.current[index + 1]?.focus();
  };
  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0)
      inputRefs.current[index - 1]?.focus();
  };
  const isComplete = otp.every((d) => d !== "");

  return (
    <div className="w-full">
      <div className="mb-8 text-center">
        <div
          className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
            isMobile
              ? "bg-white shadow-sm border border-[#84C163]/20"
              : "bg-[#84C163]/10"
          }`}
        >
          <Mail className="w-7 h-7 text-[#84C163]" />
        </div>
        <h2
          className={`font-extrabold text-slate-900 tracking-tight mb-2 ${
            isMobile ? "text-[26px]" : "text-2xl"
          }`}
        >
          Verifikasi Email
        </h2>
        <p className="text-slate-500 text-sm leading-relaxed">
          Kami telah mengirimkan kode OTP 6 digit ke{" "}
          <strong className="text-slate-800">{email || "email Anda"}</strong>.
          <br />
          <span className="text-slate-400 text-xs">
            Periksa kotak masuk, folder spam, atau console log server
            development.
          </span>
        </p>
      </div>

      <div className="flex justify-center gap-2.5 mb-8">
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(el) => {
              inputRefs.current[index] = el;
            }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            className={`w-11 text-center text-xl font-extrabold rounded-2xl border-2 text-slate-900 focus:outline-none transition-all ${
              isMobile ? "bg-white shadow-xs" : "bg-slate-50"
            } ${
              digit
                ? "border-[#84C163] bg-[#84C163]/5 text-[#558637]"
                : "border-slate-200/90 focus:border-[#84C163] focus:ring-4 focus:ring-[#84C163]/15"
            }`}
            style={{ height: "3.25rem" }}
          />
        ))}
      </div>

      <div className="space-y-4">
        <button
          onClick={onVerify}
          disabled={!isComplete || isVerifying}
          className={`w-full h-[52px] flex items-center justify-center gap-2 text-sm font-bold transition-all duration-200 cursor-pointer ${
            isMobile ? "rounded-full" : "rounded-2xl py-4"
          } ${
            isComplete && !isVerifying
              ? isMobile
                ? "bg-gradient-to-r from-[#84C163] to-[#639F44] hover:from-[#76b355] hover:to-[#568e39] text-white shadow-lg shadow-[#84C163]/30 active:scale-[0.98]"
                : "bg-[#84C163] hover:bg-[#72ad52] text-white shadow-lg shadow-[#84C163]/25"
              : isMobile
                ? "bg-slate-200/80 text-slate-400 cursor-not-allowed"
                : "bg-slate-100 text-slate-400 cursor-not-allowed"
          }`}
        >
          {isVerifying ? (
            "Memverifikasi..."
          ) : (
            <>
              Verifikasi &amp; Lanjutkan <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
        <p className="text-center text-xs sm:text-sm text-slate-500">
          Tidak menerima kode?{" "}
          <button
            type="button"
            onClick={onResend}
            disabled={isResending}
            className="text-[#558637] hover:text-[#84C163] font-bold hover:underline cursor-pointer disabled:opacity-50"
          >
            {isResending ? "Mengirim..." : "Kirim ulang"}
          </button>
        </p>
      </div>
    </div>
  );
};
