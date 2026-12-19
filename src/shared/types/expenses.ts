// ─── EXPENSES ────────────────────────────────────────────────────────────────

import type { ExpenseCategory, PaymentMethod, PayStatus, Uom } from "./common";
export interface Expense {
  id: string;
  organizationId?: string;
  outletId: string;
  date: string;
  name: string;
  category: ExpenseCategory;
  qty: number;
  uom: Uom;
  unitPriceIdr: number;
  totalIdr: number;
  supplierId?: string | null;
  supplierName?: string | null;
  paymentMethod: PaymentMethod;
  payStatus: PayStatus;
  notes?: string | null;
  countedInCogs?: boolean;
  inputMethod?: 'MANUAL' | 'AI_RECEIPT';
  receiptImageUrl?: string | null;
  receiptConfidence?: number | string | null;
  receiptNumber?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface ExpensesSummary {
  todayTotalIdr: number;
  todayCount: number;
  yesterdayTotalIdr: number;
  unpaidTotalIdr: number;
}

// Backward-compatible alias
export type ExpensesSummaryData = ExpensesSummary;
