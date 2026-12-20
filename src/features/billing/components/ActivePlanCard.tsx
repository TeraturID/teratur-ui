import React from "react";
import { RefreshCw, Sparkles } from "lucide-react";
import type { SubscriptionDetails } from "@/shared/types/api";
import {
  getAiLimitLabel,
  getOutletLimitLabel,
  getPeriodEnd,
  getPlanDescription,
  getPlanLabel,
  getStaffLimitLabel,
  getStatusLabel,
} from "@/features/billing/utils/billingMappers";

interface ActivePlanCardProps {
  subscription?: SubscriptionDetails;
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
}

const CardShell: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="bg-white p-6 rounded-2xl border border-[#E2E2E2]/80 shadow-xs">
    {children}
  </div>
);

export const ActivePlanCard: React.FC<ActivePlanCardProps> = ({
  subscription,
  isLoading,
  isError,
  onRetry,
}) => {
  if (isLoading) {
    return (
      <CardShell>
        <div className="animate-pulse space-y-3">
          <div className="h-5 w-40 bg-[#F6F6F6] rounded-full" />
          <div className="h-7 w-64 bg-[#F6F6F6] rounded-lg" />
          <div className="h-4 w-full max-w-xl bg-[#F6F6F6] rounded" />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="h-16 bg-[#F6F6F6] rounded-xl" />
            <div className="h-16 bg-[#F6F6F6] rounded-xl" />
            <div className="h-16 bg-[#F6F6F6] rounded-xl" />
          </div>
        </div>
      </CardShell>
    );
  }

  if (isError || !subscription) {
    return (
      <CardShell>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-[#0A0A0A]">
              Informasi langganan belum dapat dimuat
            </h2>
            <p className="text-sm text-[#525252] mt-1">
              Periksa koneksi Anda lalu coba muat ulang data langganan.
            </p>
          </div>
          <button
            onClick={onRetry}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-[#E2E2E2] text-[#525252] hover:bg-[#F6F6F6] font-bold text-sm rounded-xl cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" /> Muat Ulang
          </button>
        </div>
      </CardShell>
    );
  }

  const planLabel = getPlanLabel(subscription.planCode);
  const statusLabel = getStatusLabel(subscription.status);
  const isActive = subscription.status === "active";
  const periodLabel =
    subscription.status === "trialing" ? "Masa trial berakhir" : "Masa aktif s.d";

  return (
    <CardShell>
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`px-3 py-1 rounded-full text-xs font-black border ${
                isActive
                  ? "bg-[#ECFAE9] text-[#1D7F0E] border-[#48C92B]/30"
                  : "bg-[#FFF7ED] text-[#EA580C] border-[#EA580C]/30"
              }`}
            >
              PAKET AKTIF SAAT INI
            </span>
            <span className="text-xs text-[#525252]">
              • Status: {statusLabel} • {periodLabel} {getPeriodEnd(subscription)}
            </span>
          </div>
          <h2 className="text-2xl font-black text-[#0A0A0A] flex items-center gap-2">
            Teratur {planLabel}
            <Sparkles className="w-5 h-5 text-amber-500" />
          </h2>
          <p className="text-sm text-[#525252] max-w-2xl">
            {getPlanDescription(subscription.planCode)}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="bg-[#F6F6F6] p-3 rounded-xl border border-[#E2E2E2]/60">
              <span className="text-xs text-[#525252] block font-medium">
                Batas Outlet:
              </span>
              <span className="text-base font-extrabold text-[#0A0A0A]">
                {getOutletLimitLabel(subscription.outletLimit)}
              </span>
            </div>
            <div className="bg-[#F6F6F6] p-3 rounded-xl border border-[#E2E2E2]/60">
              <span className="text-xs text-[#525252] block font-medium">
                Batas Akun Staf:
              </span>
              <span className="text-base font-extrabold text-[#0066FF]">
                {getStaffLimitLabel(subscription.features.staffLimit)}
              </span>
            </div>
            <div className="bg-[#F6F6F6] p-3 rounded-xl border border-[#E2E2E2]/60">
              <span className="text-xs text-[#525252] block font-medium">
                Kuota AI Harian:
              </span>
              <span className="text-base font-extrabold text-[#1D7F0E]">
                {getAiLimitLabel(subscription.features.aiDailyLimit)}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 min-w-[200px]">
          <a
            href="#pilih-paket"
            className="px-5 py-3 bg-[#0066FF] hover:bg-[#0052CC] text-white font-bold text-sm rounded-xl shadow-sm transition-[translate,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-md flex items-center justify-center gap-2"
          >
            Lihat Pilihan Paket
          </a>
        </div>
      </div>
    </CardShell>
  );
};
