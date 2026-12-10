import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  ChevronLeft,
  Layers,
  TrendingUp,
  Store,
} from "lucide-react";
import { toast } from "sonner";
import { IloveTeraturLogo } from "../../assets";
import { Seo } from "../../components";
import { ROUTES } from "../../router/routes";
import { useAuth } from "../../hooks/useAuth";

// ─── Shared: Loading Spinner ────────────────────────────────────────────────
const Spinner = () => (
  <svg
    className="animate-spin w-4 h-4 text-white"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
  >
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    />
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8v8H4z"
    />
  </svg>
);

// ─── Desktop: Left Branding Panel ──────────────────────────────────────────
const DesktopBrandingPanel = () => (
  <div className="relative hidden lg:flex flex-col justify-between bg-slate-900 p-10 overflow-hidden">
    {/* Grid pattern */}
    <div className="pointer-events-none absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:40px_40px]" />
    <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-[#84C163]/15 blur-3xl pointer-events-none" />
    <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-[#84C163]/15 blur-3xl pointer-events-none" />

    {/* Logo */}
    <div className="relative flex items-center gap-2.5">
      <img
        src={IloveTeraturLogo}
        alt="Teratur logo"
        className="h-9 w-9 object-contain"
      />
      <span className="text-2xl font-extrabold text-white tracking-tight">
        Teratur.<span className="text-[#84C163]">ID</span>
      </span>
    </div>

    {/* Copy */}
    <div className="relative space-y-6">
      <h2 className="text-3xl font-bold text-white leading-tight tracking-tight">
        Selamat Datang
        <br />
        <span className="text-[#84C163]">Selamat Bekerja</span>
      </h2>
      <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
        Masuk ke dashboard TERATUR Anda untuk memantau performa penjualan, stok
        bahan baku, dan analisis bisnis real-time.
      </p>
      <div className="space-y-3">
        {[
          {
            icon: <Layers className="w-4 h-4" />,
            text: "Pantau Omset Real-time Lintas Cabang",
          },
          {
            icon: <Store className="w-4 h-4" />,
            text: "Analisis Re-Order Point (ROP) Bahan",
          },
          {
            icon: <TrendingUp className="w-4 h-4" />,
            text: "Rekomendasi Bisnis Bertenaga AI",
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

    {/* Footer */}
    <div className="relative flex items-center gap-2 text-slate-500 text-xs">
      <ShieldCheck className="w-4 h-4 text-[#84C163]" />
      Data Anda dienkripsi dan tersimpan aman
    </div>
  </div>
);

// ─── Shared: Login Form Fields ──────────────────────────────────────────────
const LoginFormFields = ({
  email,
  setEmail,
  password,
  setPassword,
  showPassword,
  setShowPassword,
  rememberMe,
  setRememberMe,
  loading,
  handleSubmit,
  handleFillDemoAccount: _handleFillDemoAccount,
  handleQuickLogin: _handleQuickLogin,
  inputVariant = "desktop",
}: {
  email: string;
  setEmail: (v: string) => void;
  password: string;
  setPassword: (v: string) => void;
  showPassword: boolean;
  setShowPassword: (v: boolean) => void;
  rememberMe: boolean;
  setRememberMe: (v: boolean) => void;
  loading: boolean;
  handleSubmit: (e: React.FormEvent) => void;
  handleFillDemoAccount?: (e: string, p: string) => void;
  handleQuickLogin?: (e: string, p: string) => void;
  inputVariant?: "mobile" | "desktop";
}) => {
  const isMobile = inputVariant === "mobile";

  return (
    <>
      {/* Demo Box (Opsional - tinggal uncomment jika dibutuhkan) */}
      {/* <div className="mb-6 bg-[#84C163]/10 border border-[#84C163]/30 rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-black text-slate-900">
            <Key className="w-4 h-4 text-[#84C163]" />
            Akun Demo Pemilik Bisnis (Owner):
          </div>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#84C163] text-white">Owner Access</span>
        </div>
        <button
          type="button"
          onClick={() => handleFillDemoAccount("owner1@teratur.id", "password123")}
          className="w-full p-3 rounded-xl bg-white border border-slate-200 text-left hover:border-[#84C163] active:scale-[0.98] transition-all group"
        >
          <div className="flex items-center justify-between">
            <div className="font-extrabold text-slate-900 group-hover:text-[#84C163] text-sm">☕ Owner — Kopi Teratur Braga</div>
            <span className="text-[10px] text-[#84C163] font-bold bg-[#84C163]/10 px-2 py-0.5 rounded-md">Klik Isi Form</span>
          </div>
          <div className="text-xs text-slate-500 mt-0.5">owner1@teratur.id · password123</div>
        </button>
        <button
          type="button"
          onClick={() => handleQuickLogin("owner1@teratur.id", "password123")}
          className="w-full bg-[#84C163] hover:bg-[#72ad52] active:bg-[#5a9940] text-white font-extrabold text-xs py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5"
        >
          🚀 Masuk Langsung ke Dashboard Owner
        </button>
      </div> */}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Email */}
        <div>
          <label
            htmlFor={isMobile ? "login-email-mobile" : "login-email-desktop"}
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
              id={isMobile ? "login-email-mobile" : "login-email-desktop"}
              type="email"
              required
              autoComplete="email"
              className={
                isMobile
                  ? "w-full h-[52px] pl-5 pr-12 rounded-full border border-slate-200/80 text-slate-900 text-sm font-medium bg-white placeholder:text-slate-400 shadow-xs focus:outline-none focus:ring-4 focus:ring-[#84C163]/15 focus:border-[#84C163] transition-all"
                  : "w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-slate-900 text-sm bg-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#84C163]/25 focus:border-[#84C163] transition-all"
              }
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

        {/* Password */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label
              htmlFor={
                isMobile ? "login-password-mobile" : "login-password-desktop"
              }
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
              id={isMobile ? "login-password-mobile" : "login-password-desktop"}
              type={showPassword ? "text" : "password"}
              required
              autoComplete="current-password"
              className={
                isMobile
                  ? "w-full h-[52px] pl-5 pr-12 rounded-full border border-slate-200/80 text-slate-900 text-sm font-medium bg-white placeholder:text-slate-400 shadow-xs focus:outline-none focus:ring-4 focus:ring-[#84C163]/15 focus:border-[#84C163] transition-all"
                  : "w-full pl-10 pr-12 py-3 rounded-xl border border-slate-200 text-slate-900 text-sm bg-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#84C163]/25 focus:border-[#84C163] transition-all"
              }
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

        {/* Toggle Remember Me & Lupa Password (Sama di Mobile & Desktop) */}
        <div
          className={`flex items-center justify-between ${
            isMobile ? "pt-1 pb-2 px-1" : "pt-0.5 pb-1"
          }`}
        >
          <div className="inline-flex items-center gap-2.5 select-none">
            <button
              type="button"
              role="switch"
              aria-checked={rememberMe}
              onClick={() => setRememberMe(!rememberMe)}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-[#84C163]/30 ${
                rememberMe ? "bg-[#84C163]" : "bg-slate-300"
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                  rememberMe ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
            <span
              onClick={() => setRememberMe(!rememberMe)}
              className={`cursor-pointer font-medium text-slate-600 ${
                isMobile ? "text-xs" : "text-sm"
              }`}
            >
              {isMobile ? "Ingat Saya" : "Ingat Saya "}
            </span>
          </div>

          <NavLink
            to="/forgot-password"
            className={`font-bold text-[#558637] hover:text-[#84C163] transition-colors ${
              isMobile ? "text-xs" : "text-xs hover:underline"
            }`}
          >
            Lupa Password?
          </NavLink>
        </div>

        {/* Submit Button */}
        <button
          id={isMobile ? "login-submit-mobile" : "login-submit-desktop"}
          type="submit"
          disabled={loading}
          className={
            isMobile
              ? "w-full h-[52px] flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#84C163] to-[#639F44] hover:from-[#76b355] hover:to-[#568e39] disabled:opacity-70 text-white font-bold text-sm transition-all shadow-lg shadow-[#84C163]/30 active:scale-[0.98]"
              : "w-full flex items-center justify-center gap-2 bg-[#84C163] hover:bg-[#72ad52] disabled:opacity-70 text-white font-semibold py-3.5 rounded-xl text-sm transition-all shadow-md shadow-[#84C163]/20 hover:shadow-[#84C163]/30 cursor-pointer"
          }
        >
          {loading ? (
            <>
              <Spinner /> Memproses...
            </>
          ) : (
            <>
              Masuk ke Dashboard <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      {/* Desktop Divider & Footer */}
      {!isMobile && (
        <>
          <div className="flex items-center gap-4 my-5">
            <hr className="flex-1 border-slate-100" />
            <span className="text-xs text-slate-400 font-medium">atau</span>
            <hr className="flex-1 border-slate-100" />
          </div>

          <p className="text-center text-sm text-slate-500">
            Belum punya akun?{" "}
            <NavLink
              to={ROUTES.AUTH.REGISTER}
              className="text-[#84C163] font-semibold hover:underline"
            >
              Daftar sekarang gratis
            </NavLink>
          </p>

          <div className="mt-6 flex items-center justify-center gap-1.5 text-xs text-slate-400">
            <ShieldCheck className="w-3.5 h-3.5 text-[#84C163]" />
            Terenkripsi SSL 256-bit. Data Anda aman bersama kami.
          </div>
        </>
      )}
    </>
  );
};

// ─── Main LoginPage ──────────────────────────────────────────────────────────
const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login, isLoggingIn } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const performLogin = async (loginEmail: string, loginPass: string) => {
    try {
      const data = await login({ email: loginEmail, password: loginPass });
      toast.success(`Selamat datang, ${data.user.fullName || "Owner"}!`);
      navigate(ROUTES.DASHBOARD.HOME);
    } catch (err: any) {
      const errMsg =
        err?.response?.data?.error?.message ||
        err?.message ||
        "Gagal masuk. Periksa kembali email dan password Anda.";
      toast.error(errMsg);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Silakan lengkapi email dan password.");
      return;
    }
    performLogin(email, password);
  };

  const handleFillDemoAccount = (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    toast.info("Akun demo terisi! Klik Masuk atau Masuk Langsung.");
  };

  const handleQuickLogin = (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    performLogin(demoEmail, demoPass);
  };

  const sharedProps = {
    email,
    setEmail,
    password,
    setPassword,
    showPassword,
    setShowPassword,
    rememberMe,
    setRememberMe,
    loading: isLoggingIn,
    handleSubmit,
    handleFillDemoAccount,
    handleQuickLogin,
  };

  return (
    <>
      <Seo
        title="Masuk ke Dashboard"
        description="Masuk ke dashboard Teratur.Id untuk memantau penjualan, stok, dan laporan keuangan bisnis Anda."
        path={ROUTES.AUTH.LOGIN}
        noIndex
      />

      {/* ═══════════════════════════════════════════════════════
          MOBILE layout (< lg) — Sesuai referensi desain app-style
      ═══════════════════════════════════════════════════════ */}
      <div className="lg:hidden relative min-h-dvh w-full bg-[#F5F7F8] flex flex-col justify-between px-6 pt-6 pb-8 overflow-x-hidden">
        {/* Efek Gradasi Halus di Bagian Atas */}
        <div
          className="pointer-events-none absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-[#84C163]/25 via-[#84C163]/10 to-transparent"
          aria-hidden="true"
        />

        {/* Konten Atas & Form */}
        <div className="relative z-10 flex flex-col">
          {/* Top Bar: Tombol Back Bulat & Brand Logo */}
          <div className="flex items-center justify-between mb-8">
            <Link
              to="/"
              aria-label="Kembali"
              className="w-11 h-11 rounded-full bg-white shadow-sm border border-slate-100 flex items-center justify-center text-slate-800 hover:bg-slate-50 active:scale-95 transition-all"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>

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

          {/* Hero Greeting */}
          <div className="mb-7">
            <h1 className="text-[26px] font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              <span>Selamat Datang</span>
              <span className="text-2xl" role="img" aria-label="wave">
                👋
              </span>
            </h1>
            <p className="text-sm text-slate-500 mt-1.5 leading-relaxed">
              Silakan masukkan email &amp; password Anda untuk mengakses
              dashboard bisnis.
            </p>
          </div>

          {/* Form Fields Mobile */}
          <LoginFormFields {...sharedProps} inputVariant="mobile" />
        </div>

        {/* Bottom Footer Link (Menempel rapi di bawah layar) */}
        <div className="relative z-10 pt-10 text-center space-y-3">
          <p className="text-xs text-slate-600 font-medium">
            Belum punya akun?{" "}
            <NavLink
              to={ROUTES.AUTH.REGISTER}
              className="font-bold text-[#558637] hover:text-[#84C163] transition-colors"
            >
              Daftar sekarang gratis
            </NavLink>
          </p>

          <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
            <ShieldCheck className="w-3.5 h-3.5 text-[#84C163]" />
            <span>Terenkripsi SSL 256-bit</span>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════
          DESKTOP layout (≥ lg) — card with branding panel
      ═══════════════════════════════════════════════════════ */}
      <div className="hidden lg:grid w-full max-w-5xl mx-auto grid-cols-2 gap-0 rounded-3xl overflow-hidden shadow-2xl shadow-slate-200/60 bg-white">
        <DesktopBrandingPanel />

        {/* Right: form panel */}
        <div className="relative flex flex-col justify-center px-10 py-12">
          <Link
            to="/"
            className="absolute top-6 right-6 inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-[#84C163] transition-colors bg-white/90 px-4 py-2 rounded-full border border-slate-200/80 shadow-md hover:shadow-lg hover:border-[#84C163]/40"
          >
            <ChevronLeft className="w-4 h-4" /> Kembali
          </Link>

          <div className="mb-6">
            <h1 className="text-2xl font-bold text-black tracking-tight mb-1">
              Masuk Akun Pemilik Bisnis
            </h1>
            <p className="text-slate-500 text-sm">
              Masukkan email dan password Owner untuk mengakses Dashboard.
            </p>
          </div>

          <LoginFormFields {...sharedProps} inputVariant="desktop" />
        </div>
      </div>
    </>
  );
};

export default LoginPage;
