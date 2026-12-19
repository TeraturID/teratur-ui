import React from "react";
import { Check, Layers, ShieldCheck, Store, TrendingUp } from "lucide-react";
import { IloveTeraturLogo } from "@/shared/assets";

interface RegisterBrandingPanelProps {
  currentStep: number;
}

const FEATURES = [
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
];

const STEPS = [
  { step: 1, label: "Isi data akun" },
  { step: 2, label: "Verifikasi email" },
  { step: 3, label: "Mulai kelola bisnis" },
];

export const RegisterBrandingPanel: React.FC<RegisterBrandingPanelProps> = ({
  currentStep,
}) => {
  return (
    <div className="relative hidden lg:flex flex-col justify-between bg-slate-900 p-10 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:40px_40px]" />
      <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-[#84C163]/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-[#337DBC]/15 blur-3xl pointer-events-none" />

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
          {FEATURES.map((f, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-[#84C163]">
                {f.icon}
              </div>
              <span className="text-slate-400 text-sm">{f.text}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="relative border-t border-slate-700/60 pt-6">
        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-4">
          Proses Pendaftaran
        </p>
        <div className="space-y-4">
          {STEPS.map((s) => {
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
