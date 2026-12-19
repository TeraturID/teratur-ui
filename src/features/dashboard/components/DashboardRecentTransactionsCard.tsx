import React from "react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";
import type { RecentTransactionItem } from "../types";
import { formatRupiah } from "../utils/dashboardHelpers";

interface DashboardRecentTransactionsCardProps {
  recentTransactions: RecentTransactionItem[];
}

export const DashboardRecentTransactionsCard: React.FC<
  DashboardRecentTransactionsCardProps
> = ({ recentTransactions }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between overflow-hidden">
      <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-400">
            Live Stream Kasir
          </h2>
          <p className="text-base font-extrabold text-slate-900 mt-0.5">
            Aktivitas Penjualan Real-Time
          </p>
        </div>
        <button
          onClick={() => navigate(ROUTES.DASHBOARD.LAPORAN_TRANSAKSI)}
          className="text-xs font-bold text-[#337DBC] flex items-center gap-0.5 hover:underline cursor-pointer"
        >
          Semua <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="divide-y divide-slate-100 flex-1">
        {recentTransactions.map((trx) => (
          <div
            key={trx.id}
            className="p-3.5 hover:bg-slate-50/70 transition-colors space-y-1"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-400">
                {trx.id}
              </span>
              <span className="text-xs font-black text-slate-900">
                {formatRupiah(trx.total)}
              </span>
            </div>
            <div className="text-xs font-bold text-slate-800 line-clamp-1">
              {trx.items}
            </div>
            <div className="flex items-center justify-between text-[10px] text-slate-500 pt-0.5">
              <span className="flex items-center gap-1">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    trx.paymentMethod === "QRIS" ||
                    trx.paymentMethod === "TRANSFER"
                      ? "bg-[#337DBC]"
                      : "bg-[#84C163]"
                  }`}
                />
                {trx.paymentMethod}
              </span>
              <span>{trx.time}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="p-3 bg-slate-50 border-t border-slate-100 text-center">
        <button
          onClick={() =>
            toast.success(
              "Sistem kasir tersinkronisasi otomatis dengan cloud database",
            )
          }
          className="text-xs font-bold text-[#337DBC] hover:underline cursor-pointer"
        >
          + Refresh Antrian Kasir
        </button>
      </div>
    </div>
  );
};
