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
          <div className="hidden lg:flex lg:col-span-3 flex-col justify-between p-4 bg-white rounded-2xl border border-slate-200/80 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-md transition-all duration-300">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                <span>Aksi Cepat</span>
              </div>
              <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                Shortcut
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 flex-grow mt-1">
              {/* Shortcut 1: Teratur AI */}
              <Link
                to={ROUTES.DASHBOARD.CHAT_AI}
                className="p-2 rounded-xl bg-gradient-to-br from-[#337DBC]/10 via-[#337DBC]/5 to-transparent hover:from-[#337DBC]/20 hover:to-[#337DBC]/10 border border-[#337DBC]/25 flex flex-col justify-between transition-all duration-200 group"
              >
                <div className="flex items-center justify-between">
                  <div className="w-6 h-6 rounded-lg bg-[#337DBC] text-white flex items-center justify-center shadow-xs">
                    <Sparkles className="w-3 h-3 animate-pulse" />
                  </div>
                  <ArrowUpRight className="w-3 h-3 text-[#337DBC] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <span className="text-[11px] font-bold text-slate-800 group-hover:text-[#337DBC] transition-colors leading-tight">
                  Teratur AI
                </span>
              </Link>

              {/* Shortcut 2: Stok Bahan */}
              <Link
                to={ROUTES.DASHBOARD.PERSEDIAAN}
                className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100/90 border border-slate-200/70 hover:border-slate-300 flex flex-col justify-between transition-all duration-200 group"
              >
                <div className="flex items-center justify-between">
                  <div className="w-6 h-6 rounded-lg bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
                    <Package className="w-3 h-3" />
                  </div>
                  <ArrowUpRight className="w-3 h-3 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <span className="text-[11px] font-semibold text-slate-700 group-hover:text-emerald-700 transition-colors leading-tight">
                  Stok Bahan
                </span>
              </Link>

              {/* Shortcut 3: Laporan Transaksi */}
              <Link
                to={ROUTES.DASHBOARD.LAPORAN_TRANSAKSI}
                className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100/90 border border-slate-200/70 hover:border-slate-300 flex flex-col justify-between transition-all duration-200 group"
              >
                <div className="flex items-center justify-between">
                  <div className="w-6 h-6 rounded-lg bg-indigo-500/10 text-indigo-600 flex items-center justify-center">
                    <FileText className="w-3 h-3" />
                  </div>
                  <ArrowUpRight className="w-3 h-3 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <span className="text-[11px] font-semibold text-slate-700 group-hover:text-indigo-700 transition-colors leading-tight">
                  Laporan
                </span>
              </Link>

              {/* Shortcut 4: Catat Pengeluaran */}
              <Link
                to={ROUTES.DASHBOARD.PENGELUARAN}
                className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100/90 border border-slate-200/70 hover:border-slate-300 flex flex-col justify-between transition-all duration-200 group"
              >
                <div className="flex items-center justify-between">
                  <div className="w-6 h-6 rounded-lg bg-amber-500/10 text-amber-600 flex items-center justify-center">
                    <CreditCard className="w-3 h-3" />
                  </div>
                  <ArrowUpRight className="w-3 h-3 text-slate-400 group-hover:text-amber-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <span className="text-[11px] font-semibold text-slate-700 group-hover:text-amber-700 transition-colors leading-tight">
                  Pengeluaran
                </span>
              </Link>
            </div>
          </div>
);
