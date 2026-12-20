import type { SubscriptionDetails } from "@/shared/types/api";

export const PLAN_LABELS: Record<string, string> = {
  free_trial: "Free Trial",
  starter: "Starter",
  growth: "Growth",
  pro: "Pro",
  business: "Business",
  "Teratur Free": "Free",
  "Teratur Pro": "Pro",
};

export const PLAN_DESCRIPTIONS: Record<string, string> = {
  free_trial: "Masa uji coba fitur dasar Teratur.",
  starter: "Cocok untuk gerai tunggal yang baru mulai beroperasi.",
  growth: "Untuk bisnis yang mulai mengelola stok, transfer, dan opname.",
  pro: "Untuk kafe dan resto bertumbuh dengan banyak cabang.",
  business: "Untuk jaringan franchise dan central kitchen.",
};

export const STATUS_LABELS: Record<string, string> = {
  active: "Aktif",
  trialing: "Masa Uji Coba",
  past_due: "Menunggak",
  expired: "Kedaluwarsa",
};

export const getPlanLabel = (planCode?: string | null) =>
  (planCode && PLAN_LABELS[planCode]) || planCode || "-";

export const getPlanDescription = (planCode?: string | null) =>
  (planCode && PLAN_DESCRIPTIONS[planCode]) || "Paket langganan Teratur.";

export const getStatusLabel = (status?: string | null) =>
  (status && STATUS_LABELS[status]) || status || "-";

export const formatDateId = (value?: string | null) => {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
};

export const getPeriodEnd = (sub: SubscriptionDetails) =>
  formatDateId(sub.status === "trialing" ? sub.trialEndsAt : sub.currentPeriodEnd);

export const getOutletLimitLabel = (limit: number | null) =>
  limit === null ? "Unlimited" : `${limit} Outlet`;

export const getStaffLimitLabel = (limit: number | null) =>
  limit === null ? "Unlimited" : `${limit} Akun`;

export const getAiLimitLabel = (limit: number) => `${limit} / hari`;
