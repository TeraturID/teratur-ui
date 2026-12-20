import React from "react";
import { Sparkles, Zap } from "lucide-react";

interface ActivePlanCardProps {
  onUpgrade: () => void;
  onAutoRenewal: () => void;
}

export const ActivePlanCard: React.FC<ActivePlanCardProps> = ({
  onUpgrade,
  onAutoRenewal,
}) => (
  <div className="bg-white p-6 rounded-2xl border border-[#E2E2E2]/80 shadow-xs transition-[box-shadow,border-color] duration-300 hover:shadow-md hover:border-[#E2E2E2]/80">
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-black bg-[#ECFAE9] text-[#1D7F0E] border border-[#48C92B]/30">
            PAKET AKTIF SAAT INI
          </span>
          <span className="text-xs text-[#525252]">
            • Masa aktif s.d 31 Desember 2026
          </span>
        </div>
        <h2 className="text-2xl font-black text-[#0A0A0A] flex items-center gap-2">
          Teratur Pro Business Plan
          <Sparkles className="w-5 h-5 text-amber-500" />
        </h2>
        <p className="text-sm text-[#525252] max-w-2xl">
          Solusi terlengkap untuk kedai kopi dan resto modern: Manajemen HPP
          resep otomatis, verifikasi OCR struk belanja dengan AI, dan
          multi-outlet synchronization.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <div className="bg-[#F6F6F6] p-3 rounded-xl border border-[#E2E2E2]/60 transition-colors duration-200 hover:bg-white">
            <span className="text-xs text-[#525252] block font-medium">
              Outlet Terdaftar:
            </span>
            <span className="text-base font-extrabold text-[#0A0A0A]">
              2 / 5 Outlet
            </span>
          </div>
          <div className="bg-[#F6F6F6] p-3 rounded-xl border border-[#E2E2E2]/60 transition-colors duration-200 hover:bg-white">
            <span className="text-xs text-[#525252] block font-medium">
              Kasir POS Touchscreen:
            </span>
            <span className="text-base font-extrabold text-[#0066FF]">
              Unlimited Akun
            </span>
          </div>
          <div className="bg-[#F6F6F6] p-3 rounded-xl border border-[#E2E2E2]/60 transition-colors duration-200 hover:bg-white">
            <span className="text-xs text-[#525252] block font-medium">
              AI OCR Struk Belanja:
            </span>
            <span className="text-base font-extrabold text-[#1D7F0E]">
              428 / 500 Kuota
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row lg:flex-col gap-3 min-w-[200px]">
        <button
          onClick={onUpgrade}
          className="px-5 py-3 bg-[#0066FF] hover:bg-[#0052CC] text-white font-bold text-sm rounded-xl shadow-sm transition-[translate,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-md flex items-center justify-center gap-2 cursor-pointer"
        >
          <Zap className="w-4 h-4" />
          Upgrade Paket Usaha
        </button>
        <button
          onClick={onAutoRenewal}
          className="px-5 py-3 border border-[#E2E2E2] text-[#525252] hover:bg-[#F6F6F6] font-bold text-sm rounded-xl transition-[translate,background-color,border-color] duration-200 hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
        >
          Kelola Auto-Renewal
        </button>
      </div>
    </div>
  </div>
);
