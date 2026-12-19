import type { ReactNode } from "react";
import type { Ingredient } from "@/shared/types/api";

export interface DashboardKpiStat {
  id: string;
  title: string;
  value: string;
  subtext: string;
  icon: ReactNode;
  iconBg: string;
  trend: string;
  isPositive: boolean;
  category: string;
}

export interface FinancialChartItem {
  label: string;
  revenue: string;
  cogs: string;
  profit: string;
  heightRev: number;
  heightCogs: number;
  heightProfit: number;
}

export interface LowStockUiItem {
  id: string;
  name: string;
  currentStock: string;
  minStock: string;
  supplier: string;
  status: string;
  burnRate: string;
  action: string;
}

export type DashboardMenuFilter = "terlaris" | "margin_tinggi";

export interface RecentTransactionItem {
  id: string;
  items: string;
  total: number;
  paymentMethod: string;
  time: string;
}

export type WasteReason = "expired" | "damaged" | "trial_fail" | "lost";

export interface WasteFormProps {
  ingredients: Ingredient[];
  wasteItemId: string;
  onWasteItemIdChange: (value: string) => void;
  wasteQty: string;
  onWasteQtyChange: (value: string) => void;
  wasteReason: WasteReason;
  onWasteReasonChange: (value: WasteReason) => void;
  wasteNotes: string;
  onWasteNotesChange: (value: string) => void;
  onSubmit: () => void;
  onClose: () => void;
  isRecordingWaste: boolean;
}
