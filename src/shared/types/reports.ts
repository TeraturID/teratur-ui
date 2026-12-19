// ─── REPORTS ─────────────────────────────────────────────────────────────────

import type { IngredientCategory, Uom } from "./common";
export interface StockReportItem {
  id: string;
  sku: string;
  name: string;
  category: IngredientCategory;
  uom: Uom;
  stokAwal: number;
  masuk: number;
  keluar: number;
  stokAkhir: number;
  minStock: number;
  biayaPerSatuan: number;
  totalNilai: number;
  status: 'ok' | 'low' | 'critical' | 'overstock';
  leadTimeDays: number;
  dailyUsage: number;
  rop: number | null;
  daysToStockout: number | null;
  reorderQty: number;
  supplierName?: string | null;
}

export interface ExportJobCreated {
  jobId: string;
  status: string;
}

export interface ExportJobStatus {
  id: string;
  type: string;
  status: string;
  downloadUrl: string | null;
  finishedAt: string | null;
}
