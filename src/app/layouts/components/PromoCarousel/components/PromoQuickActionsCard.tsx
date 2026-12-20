import React from "react";
import { Link } from "react-router-dom";
import {
  Zap,
  Sparkles,
  Package,
  FileText,
  CreditCard,
  ArrowUpRight,
} from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";

export const PromoQuickActionsCard: React.FC = () => (
          <div className="hidden lg:flex lg:col-span-3 flex-col justify-between p-4 bg-white rounded-2xl border border-[#E2E2E2]/80 shadow-[0_4px_20px_rgba(10, 10, 10, 0.03)] hover:shadow-md transition-all duration-300">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#0A0A0A]">
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                <span>Aksi Cepat</span>
              </div>
              <span className="text-[10px] uppercase tracking-wider font-semibold text-[#525252] bg-[#F6F6F6] px-2 py-0.5 rounded-full">
                Shortcut
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 flex-grow mt-1">
              {/* Shortcut 1: Teratur AI */}
              <Link
                to={ROUTES.DASHBOARD.CHAT_AI}
                className="p-2 rounded-xl bg-gradient-to-br from-[#0066FF]/10 via-[#0066FF]/5 to-transparent hover:from-[#0066FF]/20 hover:to-[#0066FF]/10 border border-[#0066FF]/25 flex flex-col justify-between transition-all duration-200 group"
              >
                <div className="flex items-center justify-between">
                  <div className="w-6 h-6 rounded-lg bg-[#0066FF] text-white flex items-center justify-center shadow-xs">
                    <Sparkles className="w-3 h-3 animate-pulse" />
                  </div>
                  <ArrowUpRight className="w-3 h-3 text-[#0066FF] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <span className="text-[11px] font-bold text-[#0A0A0A] group-hover:text-[#0066FF] transition-colors leading-tight">
                  Teratur AI
                </span>
              </Link>

              {/* Shortcut 2: Stok Bahan */}
              <Link
                to={ROUTES.DASHBOARD.PERSEDIAAN}
                className="p-2 rounded-xl bg-[#F6F6F6] hover:bg-[#F6F6F6]/90 border border-[#E2E2E2]/70 hover:border-[#E2E2E2] flex flex-col justify-between transition-all duration-200 group"
              >
                <div className="flex items-center justify-between">
                  <div className="w-6 h-6 rounded-lg bg-[#48C92B]/10 text-[#1D7F0E] flex items-center justify-center">
                    <Package className="w-3 h-3" />
                  </div>
                  <ArrowUpRight className="w-3 h-3 text-[#525252] group-hover:text-[#1D7F0E] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <span className="text-[11px] font-semibold text-[#525252] group-hover:text-[#1D7F0E] transition-colors leading-tight">
                  Stok Bahan
                </span>
              </Link>

              {/* Shortcut 3: Laporan Transaksi */}
              <Link
                to={ROUTES.DASHBOARD.LAPORAN_TRANSAKSI}
                className="p-2 rounded-xl bg-[#F6F6F6] hover:bg-[#F6F6F6]/90 border border-[#E2E2E2]/70 hover:border-[#E2E2E2] flex flex-col justify-between transition-all duration-200 group"
              >
                <div className="flex items-center justify-between">
                  <div className="w-6 h-6 rounded-lg bg-[#0066FF]/10 text-[#0066FF] flex items-center justify-center">
                    <FileText className="w-3 h-3" />
                  </div>
                  <ArrowUpRight className="w-3 h-3 text-[#525252] group-hover:text-[#0066FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <span className="text-[11px] font-semibold text-[#525252] group-hover:text-[#0066FF] transition-colors leading-tight">
                  Laporan
                </span>
              </Link>

              {/* Shortcut 4: Catat Pengeluaran */}
              <Link
                to={ROUTES.DASHBOARD.PENGELUARAN}
                className="p-2 rounded-xl bg-[#F6F6F6] hover:bg-[#F6F6F6]/90 border border-[#E2E2E2]/70 hover:border-[#E2E2E2] flex flex-col justify-between transition-all duration-200 group"
              >
                <div className="flex items-center justify-between">
                  <div className="w-6 h-6 rounded-lg bg-amber-500/10 text-amber-600 flex items-center justify-center">
                    <CreditCard className="w-3 h-3" />
                  </div>
                  <ArrowUpRight className="w-3 h-3 text-[#525252] group-hover:text-amber-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <span className="text-[11px] font-semibold text-[#525252] group-hover:text-amber-700 transition-colors leading-tight">
                  Pengeluaran
                </span>
              </Link>
            </div>
          </div>
);
