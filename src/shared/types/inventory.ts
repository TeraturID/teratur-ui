// ─── INVENTORY ───────────────────────────────────────────────────────────────

import type { ItemType, Uom } from "./common";
export interface InventoryItem {
  id: string;
  sku?: string;
  name: string;
  itemType: ItemType;
  uom: Uom;
  warehouseId: string | null;
  warehouseName: string | null;
  qtyOnHand: number;
  qtyReserved: number;
  qtyAvailable: number;
  minStock: number;
  avgUnitCost: number;
  purchasePriceIdr?: number;
  supplierName?: string | null;
  status: 'ok' | 'low' | 'critical';
}

export interface StockMovement {
  id: string;
  organizationId?: string;
  outletId?: string;
  warehouseId: string;
  itemType: ItemType;
  itemId: string;
  type: string;
  qty: number | string;
  unitCost: number | string;
  amountIdr: number | string;
  refType?: string | null;
  refId?: string | null;
  notes?: string | null;
  occurredAt?: string;
  createdAt?: string;
}

export interface WasteRecord {
  id: string;
  itemType: ItemType;
  itemId: string;
  itemName?: string | null;
  qty: number | string;
  uom: Uom;
  reason: 'expired' | 'damaged' | 'trial_fail' | 'lost';
  lossIdr?: number | null;
  createdAt: string;
  actorName?: string | null;
  warehouseName?: string | null;
}

// ─── TRANSFERS & OPNAMES ─────────────────────────────────────────────────────

export interface TransferLine {
  id?: string;
  organizationId?: string;
  transferId?: string;
  itemType: ItemType;
  itemId: string;
  qty: number | string;
  uom: Uom;
  unitCost?: number | string;
}

export interface StockTransfer {
  id: string;
  organizationId?: string;
  noTransfer: string;
  fromWarehouseId: string;
  toWarehouseId: string;
  status: 'in_transit' | 'completed' | 'cancelled';
  notes?: string | null;
  actorUserId?: string;
  actorName?: string | null;
  createdAt: string;
  completedAt?: string | null;
  cancelledAt?: string | null;
  lines?: TransferLine[];
}

export interface StockOpname {
  id: string;
  organizationId?: string;
  outletId: string;
  warehouseId: string;
  warehouseName?: string | null;
  itemType: ItemType;
  itemId: string;
  systemQty: number | string;
  physicalQty: number | string;
  varianceQty: number | string;
  uom: Uom;
  notes?: string | null;
  status: 'pending_review' | 'approved' | 'rejected';
  actorName?: string | null;
  createdAt: string;
  decidedAt?: string | null;
}
