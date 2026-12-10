import React, { useState, useEffect, useRef } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Mail,
  Lock,
  User,
  Phone,
  Eye,
  EyeOff,
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronDown,
  ShieldCheck,
  Check,
  AlertCircle,
  CheckCircle,
  Layers,
  Store,
  TrendingUp,
  MapPin,
  Building2,
} from "lucide-react";
import { toast } from "sonner";
import { IloveTeraturLogo } from "../../assets";
import { Seo } from "../../components";
import { ROUTES } from "../../router/routes";
import { useAuth } from "../../hooks/useAuth";

// ─────────────────────────────────────────────────────────────────────────────
// SHARED COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────

/** Password-strength meter */
const PasswordStrength = ({
  password,
  isMobile = false,
}: {
  password: string;
  isMobile?: boolean;
}) => {
  const [strength, setStrength] = useState({
    score: 0,
    label: "",
    color: "",
    barColor: "",
    percentage: 0,
  });

  useEffect(() => {
    if (!password) {
      setStrength({
        score: 0,
        label: "",
        color: "",
        barColor: "",
        percentage: 0,
      });
      return;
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
          ? {
              label: "Sedang",
              color: "text-yellow-500",
              barColor: "bg-yellow-500",
            }
          : {
              label: "Kuat",
              color: "text-[#84C163]",
              barColor: "bg-[#84C163]",
            };
    setStrength({
      score,
      ...map,
      percentage: Math.min((score / 6) * 100, 100),
    });
  }, [password]);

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

interface RegisterFormState {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  registrationId: string;
  onboardingToken: string;
  businessName: string;
  businessType: "restaurant" | "retail" | "service";
  country: string;
  province: string;
  city: string;
  plan: "free_trial" | "starter" | "growth" | "pro" | "business";
  acceptedTerms: boolean;
}

/** Step 1 form — reused by both layouts */
const Step1Account = ({
  formData,
  setFormData,
  onNext,
  isLoading,
  variant = "mobile",
}: {
  formData: RegisterFormState;
  setFormData: React.Dispatch<React.SetStateAction<RegisterFormState>>;
  onNext: () => void;
  isLoading: boolean;
  variant?: "mobile" | "desktop";
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState("");
  const isMobile = variant === "mobile";

  const passwordMatch =
    !confirmPassword || formData.password === confirmPassword;
  const isFormValid =
    formData.fullName.trim() &&
    formData.email.trim() &&
    formData.phone.trim() &&
    formData.password.length >= 8 &&
    formData.password === confirmPassword;

  const inp = isMobile
    ? "w-full h-[52px] pl-5 pr-12 rounded-full border border-slate-200/80 text-slate-900 text-sm font-medium bg-white placeholder:text-slate-400 shadow-xs focus:outline-none focus:ring-4 focus:ring-[#84C163]/15 focus:border-[#84C163] transition-all"
    : "w-full py-3 rounded-xl border border-slate-200 text-slate-900 text-sm bg-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#84C163]/25 focus:border-[#84C163] transition-all";

  const btn = isMobile
    ? "w-full h-[52px] flex items-center justify-center gap-2 rounded-full font-bold text-sm transition-all duration-200 mt-3"
    : "w-full flex items-center justify-center gap-2 font-semibold py-3.5 rounded-xl text-sm transition-all duration-200 mt-2";

  return (
    <div className="w-full">
      <div className={isMobile ? "mb-6" : "mb-5"}>
        <h2
          className={`font-extrabold text-slate-900 tracking-tight ${
            isMobile
              ? "text-[26px] flex items-center gap-2 mb-1.5"
              : "text-xl mb-1"
          }`}
        >
          <span>Buat Akun Baru</span>
          {isMobile && (
            <span className="text-2xl" role="img" aria-label="rocket">
              🚀
            </span>
          )}
        </h2>
        <p className="text-slate-500 text-sm leading-relaxed">
          Lengkapi data di bawah. Gratis, tanpa kartu kredit.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (isFormValid && !isLoading) onNext();
        }}
        className="space-y-4"
      >
        {/* Nama */}
        <div>
          <label
            className={
              isMobile
                ? "block text-[13px] font-semibold text-slate-700 mb-1.5 pl-1"
                : "block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5"
            }
          >
            Nama Lengkap
          </label>
          <div className="relative flex items-center">
            {!isMobile && (
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <User className="w-4 h-4 text-slate-400" />
              </div>
            )}
            <input
              type="text"
              required
              placeholder="Nama Anda"
              value={formData.fullName}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, fullName: e.target.value }))
              }
              className={isMobile ? inp : `${inp} pl-10 pr-4`}
            />
            {isMobile && (
              <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                <User className="w-5 h-5 text-slate-500" />
              </div>
            )}
          </div>
        </div>

        {/* Email */}
        <div>
          <label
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
              type="email"
              required
              placeholder="nama@bisnisanda.com"
              value={formData.email}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, email: e.target.value }))
              }
              className={isMobile ? inp : `${inp} pl-10 pr-4`}
            />
            {isMobile && (
              <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                <Mail className="w-5 h-5 text-slate-500" />
              </div>
            )}
          </div>
        </div>

        {/* Telepon */}
        <div>
          <label
            className={
              isMobile
                ? "block text-[13px] font-semibold text-slate-700 mb-1.5 pl-1"
                : "block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5"
            }
          >
            Nomor Telepon
          </label>
          <div className="relative flex items-center">
            {!isMobile && (
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Phone className="w-4 h-4 text-slate-400" />
              </div>
            )}
            <input
              type="tel"
              required
              placeholder="08123456789"
              value={formData.phone}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, phone: e.target.value }))
              }
              className={isMobile ? inp : `${inp} pl-10 pr-4`}
            />
            {isMobile && (
              <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                <Phone className="w-5 h-5 text-slate-500" />
              </div>
            )}
          </div>
        </div>

        {/* Password */}
        <div>
          <label
            className={
              isMobile
                ? "block text-[13px] font-semibold text-slate-700 mb-1.5 pl-1"
                : "block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5"
            }
          >
            Password
          </label>
          <div className="relative flex items-center">
            {!isMobile && (
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Lock className="w-4 h-4 text-slate-400" />
              </div>
            )}
            <input
              type={showPassword ? "text" : "password"}
              required
              placeholder="Buat password (min 8 karakter)"
              value={formData.password}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, password: e.target.value }))
              }
              className={isMobile ? inp : `${inp} pl-10 pr-11`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className={`absolute inset-y-0 right-0 flex items-center transition-colors cursor-pointer focus:outline-none ${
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
          <PasswordStrength password={formData.password} isMobile={isMobile} />
        </div>

        {/* Konfirmasi */}
        <div>
          <label
            className={
              isMobile
                ? "block text-[13px] font-semibold text-slate-700 mb-1.5 pl-1"
                : "block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5"
            }
          >
            Konfirmasi Password
          </label>
          <div className="relative flex items-center">
            {!isMobile && (
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Lock className="w-4 h-4 text-slate-400" />
              </div>
            )}
            <input
              type={showConfirm ? "text" : "password"}
              required
              placeholder="Ulangi password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={`${isMobile ? inp : `${inp} pl-10 pr-11`} ${
                confirmPassword && !passwordMatch
                  ? "!border-red-400 focus:!border-red-400 focus:!ring-red-400/25"
                  : confirmPassword && passwordMatch
                    ? "!border-[#84C163] focus:!border-[#84C163] focus:!ring-[#84C163]/25"
                    : ""
              }`}
            />
            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              className={`absolute inset-y-0 right-0 flex items-center transition-colors cursor-pointer focus:outline-none ${
                isMobile
                  ? "pr-4 text-[#558637] hover:text-[#84C163]"
                  : "pr-3.5 text-slate-400 hover:text-slate-600"
              }`}
              aria-label="Toggle confirm password visibility"
            >
              {showConfirm ? (
                <Eye className={isMobile ? "w-5 h-5" : "w-4 h-4"} />
              ) : (
                <EyeOff className={isMobile ? "w-5 h-5" : "w-4 h-4"} />
              )}
            </button>
          </div>
          {confirmPassword && (
            <p
              className={`mt-1.5 text-[11px] flex items-center gap-1 font-medium ${
                isMobile ? "pl-2" : ""
              } ${passwordMatch ? "text-[#84C163]" : "text-red-500"}`}
            >
              {passwordMatch ? (
                <>
                  <Check className="w-3 h-3" /> Password cocok
                </>
              ) : (
                <>
                  <AlertCircle className="w-3 h-3" /> Password tidak cocok
                </>
              )}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={!isFormValid || isLoading}
          className={`${btn} ${
            isFormValid && !isLoading
              ? isMobile
                ? "bg-gradient-to-r from-[#84C163] to-[#639F44] hover:from-[#76b355] hover:to-[#568e39] text-white shadow-lg shadow-[#84C163]/30 active:scale-[0.98] cursor-pointer"
                : "bg-[#84C163] hover:bg-[#72ad52] active:bg-[#5a9940] text-white shadow-lg shadow-[#84C163]/25 cursor-pointer"
              : isMobile
                ? "bg-slate-200/80 text-slate-400 cursor-not-allowed"
                : "bg-slate-100 text-slate-400 cursor-not-allowed"
          }`}
        >
          {isLoading ? (
            "Memproses Akun..."
          ) : (
            <>
              Lanjutkan <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>

        {!isMobile && (
          <p className="text-center text-sm text-slate-500">
            Sudah punya akun?{" "}
            <NavLink
              to={ROUTES.AUTH.LOGIN}
              className="text-[#84C163] font-bold hover:underline"
            >
              Masuk
            </NavLink>
          </p>
        )}
      </form>
    </div>
  );
};

/** Step 2 OTP — reused by both layouts */
const Step2OTP = ({
  otp,
  setOtp,
  onVerify,
  onResend,
  isVerifying,
  isResending,
  email,
  variant = "mobile",
}: {
  otp: string[];
  setOtp: React.Dispatch<React.SetStateAction<string[]>>;
  onVerify: () => void;
  onResend: () => void;
  isVerifying: boolean;
  isResending: boolean;
  email: string;
  variant?: "mobile" | "desktop";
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
    e: React.KeyboardEvent<HTMLInputElement>,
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

/** Step 3 Bisnis — reused by both layouts */
const Step3Business = ({
  formData,
  setFormData,
  onSubmit,
  isCompleting,
  variant = "mobile",
}: {
  formData: RegisterFormState;
  setFormData: React.Dispatch<React.SetStateAction<RegisterFormState>>;
  onSubmit: (e: React.FormEvent) => void;
  isCompleting: boolean;
  variant?: "mobile" | "desktop";
}) => {
  const isMobile = variant === "mobile";

  const inp = isMobile
    ? "w-full h-[52px] pl-5 pr-12 rounded-full border border-slate-200/80 text-slate-900 text-sm font-medium bg-white placeholder:text-slate-400 shadow-xs focus:outline-none focus:ring-4 focus:ring-[#84C163]/15 focus:border-[#84C163] transition-all"
    : "w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 text-sm bg-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#84C163]/25 focus:border-[#84C163] transition-all";

  const sel = isMobile
    ? "w-full h-[52px] pl-5 pr-10 rounded-full border border-slate-200/80 text-slate-800 text-sm font-medium bg-white shadow-xs appearance-none focus:outline-none focus:ring-4 focus:ring-[#84C163]/15 focus:border-[#84C163] transition-all"
    : "w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-600 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#84C163]/25 focus:border-[#84C163] transition-all";

  const btn = isMobile
    ? "w-full h-[52px] flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#84C163] to-[#639F44] hover:from-[#76b355] hover:to-[#568e39] text-white font-bold text-sm transition-all shadow-lg shadow-[#84C163]/30 active:scale-[0.98] cursor-pointer disabled:opacity-60"
    : "w-full flex items-center justify-center gap-2 bg-[#84C163] hover:bg-[#72ad52] text-white font-semibold py-3.5 rounded-xl text-sm transition-all shadow-md shadow-[#84C163]/20 cursor-pointer disabled:opacity-60";

  const lbl = isMobile
    ? "block text-[13px] font-semibold text-slate-700 mb-1.5 pl-1"
    : "block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5";

  return (
    <div className="w-full">
      <div className={isMobile ? "mb-6" : "mb-5"}>
        <h2
          className={`font-extrabold text-slate-900 tracking-tight ${
            isMobile
              ? "text-[26px] flex items-center gap-2 mb-1.5"
              : "text-xl mb-1"
          }`}
        >
          <span>Detail Bisnis</span>
          {isMobile && (
            <span className="text-2xl" role="img" aria-label="store">
              🏪
            </span>
          )}
        </h2>
        <p className="text-slate-500 text-sm leading-relaxed">
          Lengkapi informasi bisnis Anda untuk mulai mengelola.
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className={lbl}>Nama Bisnis / Toko</label>
          <div className="relative flex items-center">
            <input
              type="text"
              required
              placeholder="e.g. Kopi Teratur Braga"
              value={formData.businessName}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  businessName: e.target.value,
                }))
              }
              className={inp}
            />
            {isMobile && (
              <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                <Building2 className="w-5 h-5 text-slate-500" />
              </div>
            )}
          </div>
        </div>

        <div className={isMobile ? "space-y-4" : "grid grid-cols-2 gap-3"}>
          <div>
            <label className={lbl}>Tipe Bisnis</label>
            <div className="relative flex items-center">
              <select
                value={formData.businessType}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    businessType: e.target.value as
                      | "restaurant"
                      | "retail"
                      | "service",
                  }))
                }
                className={sel}
              >
                <option value="restaurant">Restaurant / Kafe</option>
                <option value="retail">Retail / Minimarket</option>
                <option value="service">Jasa / Service</option>
              </select>
              {isMobile && (
                <ChevronDown className="w-4 h-4 text-slate-500 absolute right-4 pointer-events-none" />
              )}
            </div>
          </div>

          <div>
            <label className={lbl}>Negara</label>
            <div className="relative flex items-center">
              <select
                value={formData.country}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, country: e.target.value }))
                }
                className={sel}
              >
                <option value="Indonesia">Indonesia</option>
                <option value="Singapura">Singapura</option>
              </select>
              {isMobile && (
                <ChevronDown className="w-4 h-4 text-slate-500 absolute right-4 pointer-events-none" />
              )}
            </div>
          </div>
        </div>

        <div>
          <label className={lbl}>Provinsi</label>
          <div className="relative flex items-center">
            <input
              type="text"
              required
              placeholder="e.g. Jawa Barat"
              value={formData.province}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, province: e.target.value }))
              }
              className={inp}
            />
            {isMobile && (
              <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                <MapPin className="w-5 h-5 text-slate-500" />
              </div>
            )}
          </div>
        </div>

        <div>
          <label className={lbl}>Kota</label>
          <div className="relative flex items-center">
            <input
              type="text"
              required
              placeholder="e.g. Bandung"
              value={formData.city}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, city: e.target.value }))
              }
              className={inp}
            />
            {isMobile && (
              <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                <MapPin className="w-5 h-5 text-slate-500" />
              </div>
            )}
          </div>
        </div>

        <div>
          <label className={lbl}>Plan Bisnis</label>
          <div className="relative flex items-center">
            <select
              value={formData.plan}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  plan: e.target.value as any,
                }))
              }
              className={sel}
            >
              <option value="pro">
                Teratur Pro (Lengkap: Multi Outlet &amp; AI)
              </option>
              <option value="growth">
                Teratur Growth (Inventori &amp; COGS)
              </option>
              <option value="starter">Teratur Starter (Kasir Dasar)</option>
              <option value="free_trial">Free Trial 14 Hari</option>
            </select>
            {isMobile && (
              <ChevronDown className="w-4 h-4 text-slate-500 absolute right-4 pointer-events-none" />
            )}
          </div>
        </div>

        {/* Terms Agreement: Toggle Switch di Mobile, Checkbox di Desktop */}
        {isMobile ? (
          <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
            <button
              type="button"
              role="switch"
              aria-checked={formData.acceptedTerms}
              onClick={() =>
                setFormData((prev) => ({
                  ...prev,
                  acceptedTerms: !prev.acceptedTerms,
                }))
              }
              className={`relative inline-flex h-6 w-11 shrink-0 mt-0.5 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                formData.acceptedTerms ? "bg-[#84C163]" : "bg-slate-300"
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                  formData.acceptedTerms ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
            <span
              onClick={() =>
                setFormData((prev) => ({
                  ...prev,
                  acceptedTerms: !prev.acceptedTerms,
                }))
              }
              className="text-xs text-slate-600 leading-relaxed cursor-pointer select-none"
            >
              Saya menyetujui{" "}
              <Link
                to={ROUTES.TERMS}
                onClick={(e) => e.stopPropagation()}
                className="text-[#558637] font-bold hover:underline"
              >
                Syarat &amp; Ketentuan
              </Link>{" "}
              dan{" "}
              <Link
                to={ROUTES.PRIVACY}
                onClick={(e) => e.stopPropagation()}
                className="text-[#558637] font-bold hover:underline"
              >
                Kebijakan Privasi
              </Link>{" "}
              Teratur.ID
            </span>
          </div>
        ) : (
          <div className="flex items-start gap-3 p-3 border border-slate-200 rounded-xl bg-white">
            <input
              type="checkbox"
              id="terms"
              required
              checked={formData.acceptedTerms}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  acceptedTerms: e.target.checked,
                }))
              }
              className="mt-0.5 w-4 h-4 rounded border-slate-300 text-[#84C163] focus:ring-[#84C163]/25 cursor-pointer"
            />
            <label
              htmlFor="terms"
              className="text-xs text-slate-600 leading-relaxed cursor-pointer"
            >
              Saya menyetujui{" "}
              <Link
                to={ROUTES.TERMS}
                className="text-[#84C163] font-bold hover:underline"
              >
                Syarat &amp; Ketentuan
              </Link>{" "}
              dan{" "}
              <Link
                to={ROUTES.PRIVACY}
                className="text-[#84C163] font-bold hover:underline"
              >
                Kebijakan Privasi
              </Link>{" "}
              Teratur.ID
            </label>
          </div>
        )}

        <button
          type="submit"
          disabled={isCompleting || !formData.acceptedTerms}
          className={btn}
        >
          {isCompleting ? (
            "Menyiapkan Bisnis Anda..."
          ) : (
            <>
              <CheckCircle className="w-4 h-4" /> Mulai Kelola Bisnis
            </>
          )}
        </button>
      </form>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// MOBILE — Progress bar (disesuaikan dengan pill container transparan)
// ─────────────────────────────────────────────────────────────────────────────
const MobileProgressBar = ({ currentStep }: { currentStep: number }) => {
  const steps = [
    { label: "Akun" },
    { label: "Verifikasi" },
    { label: "Bisnis" },
  ];
  return (
    <div className="w-full bg-white/80 backdrop-blur-md border border-slate-200/70 rounded-2xl p-3.5 mb-6 shadow-xs">
      <div className="flex gap-1.5 mb-2.5">
        {steps.map((_, i) => {
          const stepNum = i + 1;
          const filled = currentStep >= stepNum;
          return (
            <div
              key={i}
              className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
                filled ? "bg-[#84C163]" : "bg-slate-200/90"
              }`}
            />
          );
        })}
      </div>
      <div className="flex justify-between">
        {steps.map((s, i) => {
          const stepNum = i + 1;
          const isCompleted = currentStep > stepNum;
          const isActive = currentStep === stepNum;
          return (
            <div key={i} className="flex items-center gap-1.5">
              <div
                className={`w-4 h-4 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isCompleted || isActive ? "bg-[#84C163]" : "bg-slate-200"
                }`}
              >
                {isCompleted ? (
                  <Check className="w-2.5 h-2.5 text-white" />
                ) : (
                  <span
                    className={`text-[9px] font-black ${
                      isActive ? "text-white" : "text-slate-500"
                    }`}
                  >
                    {stepNum}
                  </span>
                )}
              </div>
              <span
                className={`text-[11px] font-bold ${
                  isActive || isCompleted ? "text-slate-800" : "text-slate-400"
                }`}
              >
                {s.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// DESKTOP — Left Branding Panel
// ─────────────────────────────────────────────────────────────────────────────
const DesktopBrandingPanel = ({ currentStep }: { currentStep: number }) => {
  const steps = [
    { step: 1, label: "Isi data akun" },
    { step: 2, label: "Verifikasi email" },
    { step: 3, label: "Mulai kelola bisnis" },
  ];
  return (
    <div className="relative hidden lg:flex flex-col justify-between bg-slate-900 p-10 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:40px_40px]" />
      <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-[#84C163]/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-[#337DBC]/15 blur-3xl pointer-events-none" />

      {/* Logo */}
      <div className="relative flex items-center gap-2.5">
        <img
          src={IloveTeraturLogo}
          alt="Teratur logo"
          className="h-9 w-9 object-contain"
        />
        <span className="text-2xl font-extrabold text-white tracking-tight">
          Teratur.ID
        </span>
      </div>

      {/* Copy */}
      <div className="relative space-y-4">
        <h2 className="text-3xl font-bold text-white leading-tight tracking-tight">
          Mulai Kelola Bisnis
          <br />
          <span className="text-[#84C163]">Lebih Teratur</span>
        </h2>
        <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
          Buat akun gratis dan rasakan kemudahan mengelola transaksi, stok, dan
          laporan keuangan dalam satu platform.
        </p>
        <div className="space-y-3">
          {[
            {
              icon: <Layers className="w-4 h-4" />,
              text: "Kasir & transaksi tercatat otomatis",
            },
            {
              icon: <Store className="w-4 h-4" />,
              text: "Stok terpantau real-time, anti selisih",
            },
            {
              icon: <TrendingUp className="w-4 h-4" />,
              text: "Laporan keuangan siap tanpa hitung manual",
            },
          ].map((f, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-[#84C163]">
                {f.icon}
              </div>
              <span className="text-slate-400 text-sm">{f.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Desktop step tracker */}
      <div className="relative border-t border-slate-700/60 pt-6">
        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-4">
          Proses Pendaftaran
        </p>
        <div className="space-y-4">
          {steps.map((s) => {
            const isCompleted = currentStep > s.step;
            const isActive = currentStep === s.step;
            return (
              <div key={s.step} className="flex items-center gap-3">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                    isCompleted
                      ? "bg-[#84C163] text-white"
                      : isActive
                        ? "border-2 border-[#84C163] text-[#84C163] bg-[#84C163]/10"
                        : "border border-slate-700 text-slate-500"
                  }`}
                >
                  {isCompleted ? <Check className="w-3.5 h-3.5" /> : s.step}
                </div>
                <span
                  className={`text-sm font-medium ${
                    isActive || isCompleted ? "text-white" : "text-slate-500"
                  }`}
                >
                  {s.label}
                </span>
              </div>
            );
          })}
        </div>
        <div className="flex items-center gap-2 mt-6 text-[10px] text-slate-500">
          <ShieldCheck className="w-3.5 h-3.5 text-[#84C163]" />
          <span>Data Anda dienkripsi dan tersimpan aman</span>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// MAIN PAGE
// ─────────────────────────────────────────────────────────────────────────────
const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    registerStart,
    verifyOtp,
    resendOtp,
    completeRegistration,
    isRegistering,
    isVerifyingOtp,
    isResendingOtp,
    isCompletingRegistration,
  } = useAuth();

  const [step, setStep] = useState(1);
  const totalSteps = 3;
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  const [formData, setFormData] = useState<RegisterFormState>({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    registrationId: "",
    onboardingToken: "",
    businessName: "",
    businessType: "restaurant",
    country: "Indonesia",
    province: "DKI Jakarta",
    city: "Jakarta",
    plan: "pro",
    acceptedTerms: true,
  });

  const goBack = () => setStep((s) => Math.max(s - 1, 1));

  // Handler Step 1 -> Start
  const handleStep1Submit = async () => {
    try {
      const res = await registerStart({
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
      });
      setFormData((prev) => ({ ...prev, registrationId: res.registrationId }));
      toast.success("Kode OTP telah dikirim ke email Anda!");
      setStep(2);
    } catch (err: any) {
      const msg =
        err?.response?.data?.error?.message ||
        err?.message ||
        "Gagal memulai registrasi.";
      toast.error(msg);
    }
  };

  // Handler Step 2 -> Verify OTP
  const handleStep2Verify = async () => {
    const otpCode = otp.join("");
    if (otpCode.length !== 6) {
      toast.error("Kode OTP harus 6 digit.");
      return;
    }
    try {
      const res = await verifyOtp({
        registrationId: formData.registrationId,
        otp: otpCode,
      });
      setFormData((prev) => ({
        ...prev,
        onboardingToken: res.onboardingToken,
      }));
      toast.success("Email berhasil diverifikasi!");
      setStep(3);
    } catch (err: any) {
      const msg =
        err?.response?.data?.error?.message ||
        err?.message ||
        "Kode OTP salah atau kadaluarsa.";
      toast.error(msg);
    }
  };

  // Handler Resend OTP
  const handleResendOtp = async () => {
    if (!formData.registrationId) {
      toast.error("ID registrasi tidak ditemukan. Silakan mulai ulang.");
      return;
    }
    try {
      await resendOtp(formData.registrationId);
      toast.success("Kode OTP baru telah dikirimkan ke email.");
    } catch (err: any) {
      const msg =
        err?.response?.data?.error?.message ||
        err?.message ||
        "Gagal mengirim ulang OTP.";
      toast.error(msg);
    }
  };

  // Handler Step 3 -> Complete
  const handleStep3Submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.businessName) {
      toast.error("Nama bisnis wajib diisi.");
      return;
    }
    try {
      const res = await completeRegistration({
        onboardingToken: formData.onboardingToken,
        businessName: formData.businessName,
        businessType: formData.businessType,
        country: formData.country,
        province: formData.province,
        city: formData.city,
        plan: formData.plan,
        acceptedTerms: formData.acceptedTerms,
      });
      toast.success(
        `Selamat datang di Teratur.ID, ${res.user.fullName}! Bisnis Anda siap dikelola.`,
      );
      navigate(ROUTES.DASHBOARD.HOME);
    } catch (err: any) {
      const msg =
        err?.response?.data?.error?.message ||
        err?.message ||
        "Gagal menyelesaikan pendaftaran bisnis.";
      toast.error(msg);
    }
  };

  return (
    <>
      <Seo
        title="Daftar Akun Bisnis"
        description="Buat akun Teratur.Id dan mulai kelola kasir, stok, HPP, serta laporan keuangan bisnis Anda dalam satu platform."
        path={ROUTES.AUTH.REGISTER}
        noIndex
      />

      {/* ═══════════════════════════════════════════════════════════════
          MOBILE (< lg) — Sesuai model UI halaman Login
      ═══════════════════════════════════════════════════════════════ */}
      <div className="lg:hidden relative min-h-dvh w-full bg-[#F5F7F8] flex flex-col justify-between px-6 pt-6 pb-8 overflow-x-hidden">
        {/* Efek Gradasi Halus di Bagian Atas */}
        <div
          className="pointer-events-none absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-[#84C163]/25 via-[#84C163]/10 to-transparent"
          aria-hidden="true"
        />

        {/* Konten Atas & Form */}
        <div className="relative z-10 flex flex-col">
          {/* Top Bar: Tombol Back Bulat & Brand Logo */}
          <div className="flex items-center justify-between mb-6">
            {step > 1 ? (
              <button
                type="button"
                onClick={goBack}
                aria-label="Kembali ke langkah sebelumnya"
                className="w-11 h-11 rounded-full bg-white shadow-sm border border-slate-100 flex items-center justify-center text-slate-800 hover:bg-slate-50 active:scale-95 transition-all cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            ) : (
              <Link
                to="/"
                aria-label="Kembali ke beranda"
                className="w-11 h-11 rounded-full bg-white shadow-sm border border-slate-100 flex items-center justify-center text-slate-800 hover:bg-slate-50 active:scale-95 transition-all"
              >
                <ArrowLeft className="w-5 h-5" />
              </Link>
            )}

            <Link to="/" className="flex items-center gap-2">
              <img
                src={IloveTeraturLogo}
                alt="Teratur logo"
                className="h-7 w-7 object-contain"
              />
              <span className="text-base font-extrabold text-slate-900 tracking-tight">
                Teratur.<span className="text-[#84C163]">ID</span>
              </span>
            </Link>
          </div>

          {/* Progress Bar Step */}
          <MobileProgressBar currentStep={step} />

          {/* Konten Step */}
          {step === 1 && (
            <Step1Account
              formData={formData}
              setFormData={setFormData}
              onNext={handleStep1Submit}
              isLoading={isRegistering}
              variant="mobile"
            />
          )}
          {step === 2 && (
            <Step2OTP
              otp={otp}
              setOtp={setOtp}
              onVerify={handleStep2Verify}
              onResend={handleResendOtp}
              isVerifying={isVerifyingOtp}
              isResending={isResendingOtp}
              email={formData.email}
              variant="mobile"
            />
          )}
          {step === 3 && (
            <Step3Business
              formData={formData}
              setFormData={setFormData}
              onSubmit={handleStep3Submit}
              isCompleting={isCompletingRegistration}
              variant="mobile"
            />
          )}
        </div>

        {/* Bottom Footer Link */}
        <div className="relative z-10 pt-8 text-center space-y-3">
          {step === 1 && (
            <p className="text-xs text-slate-600 font-medium">
              Sudah punya akun?{" "}
              <NavLink
                to={ROUTES.AUTH.LOGIN}
                className="font-bold text-[#558637] hover:text-[#84C163] transition-colors"
              >
                Masuk sekarang
              </NavLink>
            </p>
          )}

          <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
            <ShieldCheck className="w-3.5 h-3.5 text-[#84C163]" />
            <span>Terenkripsi SSL 256-bit</span>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════
          DESKTOP (≥ lg) — card with branding panel
      ═══════════════════════════════════════════════════════════════ */}
      <div className="hidden lg:grid w-full max-w-5xl mx-auto grid-cols-2 gap-0 rounded-3xl overflow-hidden shadow-2xl shadow-slate-200/60 bg-white">
        <DesktopBrandingPanel currentStep={step} />

        {/* Right: form panel */}
        <div className="relative flex flex-col justify-center px-10 py-10">
          {step > 1 ? (
            <button
              type="button"
              onClick={goBack}
              className="absolute top-6 right-6 inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-[#84C163] transition-colors bg-white/90 px-4 py-2 rounded-full border border-slate-200/80 shadow-md hover:shadow-lg hover:border-[#84C163]/40 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" /> Kembali
            </button>
          ) : (
            <Link
              to="/"
              className="absolute top-6 right-6 inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-[#84C163] transition-colors bg-white/90 px-4 py-2 rounded-full border border-slate-200/80 shadow-md hover:shadow-lg hover:border-[#84C163]/40"
            >
              <ChevronLeft className="w-4 h-4" /> Kembali
            </Link>
          )}

          <div className="mb-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Langkah {step} dari {totalSteps}
          </div>

          {step === 1 && (
            <Step1Account
              formData={formData}
              setFormData={setFormData}
              onNext={handleStep1Submit}
              isLoading={isRegistering}
              variant="desktop"
            />
          )}
          {step === 2 && (
            <Step2OTP
              otp={otp}
              setOtp={setOtp}
              onVerify={handleStep2Verify}
              onResend={handleResendOtp}
              isVerifying={isVerifyingOtp}
              isResending={isResendingOtp}
              email={formData.email}
              variant="desktop"
            />
          )}
          {step === 3 && (
            <Step3Business
              formData={formData}
              setFormData={setFormData}
              onSubmit={handleStep3Submit}
              isCompleting={isCompletingRegistration}
              variant="desktop"
            />
          )}
        </div>
      </div>
    </>
  );
};

export default RegisterPage;
