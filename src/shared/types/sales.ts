// ─── SALES & POS ─────────────────────────────────────────────────────────────

import type { OrderType, PaymentMethod } from "./common";
export interface SaleItem {
  productId: string;
  name: string;
  qty: number;
  unitPriceIdr: number;
  lineTotalIdr: number;
}

export interface Sale {
  id: string;
  noNota: string;
  soldAt: string;
  soldAtDisplay: string;
  cashier: {
    staffId: string | null;
    name: string;
  };
  orderType: OrderType;
  paymentMethod: PaymentMethod;
  customerName?: string | null;
  subtotalIdr: number;
  discountIdr: number;
  taxIdr: number;
  totalIdr: number;
  cogsIdr: number;
  status: 'paid' | 'pending' | 'cancelled';
  items: SaleItem[];
}

export interface PosReceipt extends Sale {
  receipt: {
    title: string;
    lines: string[];
    footer: string;
  };
}
