import React, { useRef } from "react";
import { AuthButton } from "./ui/AuthButton";

interface RegisterStep2OtpProps {
  otp: string[];
  setOtp: React.Dispatch<React.SetStateAction<string[]>>;
  onVerify: () => void;
  onResend: () => void;
  isVerifying: boolean;
  isResending: boolean;
  email: string;
}

export const RegisterStep2Otp: React.FC<RegisterStep2OtpProps> = ({
  otp,
  setOtp,
  onVerify,
  onResend,
  isVerifying,
  isResending,
  email,
}) => {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, value: string) => {
    if (value && !/^\d$/.test(value)) return;
    const next = [...otp];
    next[index] = value;
    setOtp(next);
    if (value && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyDown = (
    index: number,
    event: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (event.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const isComplete = otp.every((digit) => digit !== "");

  return (
    <div className="w-full">
      <div className="mb-7">
        <h2 className="font-display text-[2.05rem] font-semibold leading-[1.05] tracking-[-0.045em] text-[#0A0A0A]">
          Verifikasi email
        </h2>
        <p className="mt-3 text-[14px] leading-[1.55] text-[#525252]">
          Kami mengirim kode 6 digit ke{" "}
          <span className="font-medium text-[#0A0A0A]">
            {email || "email Anda"}
          </span>
          .
        </p>
        <p className="mt-2 text-[12px] leading-[1.55] text-[#525252]">
          Periksa kotak masuk atau folder spam Anda.
        </p>
      </div>

      <div
        aria-label="Kode verifikasi 6 digit"
        className="mb-6 grid grid-cols-6 gap-2"
      >
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(element) => {
              inputRefs.current[index] = element;
            }}
            type="text"
            inputMode="numeric"
            autoComplete={index === 0 ? "one-time-code" : "off"}
            maxLength={1}
            aria-label={`Kode OTP digit ${index + 1}`}
            value={digit}
            onChange={(event) => handleChange(index, event.target.value)}
            onKeyDown={(event) => handleKeyDown(index, event)}
            onFocus={(event) => event.target.select()}
            className={`h-[60px] w-full rounded-[8px] border bg-white text-center font-display text-[1.5rem] font-semibold leading-none text-[#0A0A0A] transition-[border-color,box-shadow] duration-200 focus:outline-none focus:ring-2 focus:ring-[#0066FF]/10 motion-reduce:transition-none ${
              digit
                ? "border-[#0A0A0A]"
                : "border-[#E2E2E2] focus:border-[#0066FF]"
            }`}
          />
        ))}
      </div>

      <div className="space-y-5">
        <AuthButton
          onClick={onVerify}
          loading={isVerifying}
          loadingLabel="Memverifikasi..."
          disabled={!isComplete}
        >
          Verifikasi
        </AuthButton>
        <p className="text-center text-[13px] leading-[1.5] text-[#525252]">
          Tidak menerima kode?{" "}
          <button
            type="button"
            onClick={onResend}
            disabled={isResending}
            className="rounded-sm font-medium text-[#0A0A0A] underline decoration-[#0A0A0A] underline-offset-[3px] transition-opacity duration-200 hover:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none"
          >
            {isResending ? "Mengirim..." : "Kirim ulang"}
          </button>
        </p>
      </div>
    </div>
  );
};
