import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";
import type { RecentTransactionItem } from "../types";
import { formatRupiah } from "../utils/dashboardHelpers";

interface DashboardRecentTransactionsCardProps {
  recentTransactions: RecentTransactionItem[];
  onRefresh: () => void;
}

export const DashboardRecentTransactionsCard: React.FC<
  DashboardRecentTransactionsCardProps
> = ({ recentTransactions, onRefresh }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-2xl border border-[#E2E2E2]/80 shadow-sm flex flex-col justify-between overflow-hidden">
      <div className="p-4 sm:p-5 border-b border-[#E2E2E2] flex items-center justify-between">
        <div>
          <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#525252]">
            Live Stream Kasir
          </h2>
          <p className="text-base font-extrabold text-[#0A0A0A] mt-0.5">
            Aktivitas Penjualan Real-Time
          </p>
        </div>
        <button
          onClick={() => navigate(ROUTES.DASHBOARD.LAPORAN_TRANSAKSI)}
          className="text-xs font-bold text-[#0066FF] flex items-center gap-0.5 hover:underline cursor-pointer"
        >
          Semua <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="divide-y divide-[#E2E2E2] flex-1">
        {recentTransactions.length === 0 && (
          <div className="p-8 text-center text-xs font-semibold text-[#525252]">
            Belum ada transaksi pada periode ini.
          </div>
        )}
        {recentTransactions.map((trx) => (
          <div
            key={trx.id}
            className="p-3.5 hover:bg-[#F6F6F6]/70 transition-colors space-y-1"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-[#525252]">
                {trx.id}
              </span>
              <span className="text-xs font-black text-[#0A0A0A]">
                {formatRupiah(trx.total)}
              </span>
            </div>
            <div className="text-xs font-bold text-[#0A0A0A] line-clamp-1">
              {trx.items}
            </div>
            <div className="flex items-center justify-between text-[10px] text-[#525252] pt-0.5">
              <span className="flex items-center gap-1">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    trx.paymentMethod === "QRIS" ||
                    trx.paymentMethod === "TRANSFER"
                      ? "bg-[#0066FF]"
                      : "bg-[#48C92B]"
                  }`}
                />
                {trx.paymentMethod}
              </span>
              <span>{trx.time}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="p-3 bg-[#F6F6F6] border-t border-[#E2E2E2] text-center">
        <button
          onClick={onRefresh}
          className="text-xs font-bold text-[#0066FF] hover:underline cursor-pointer"
        >
          Refresh Data Penjualan
        </button>
      </div>
    </div>
  );
};
