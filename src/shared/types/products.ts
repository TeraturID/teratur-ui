// ─── PRODUCTS & INGREDIENTS ──────────────────────────────────────────────────

import type { IngredientCategory, ItemType, Uom } from "./common";
export type ProductKind = 'made_to_order' | 'finished_good' | 'pre_order';
export type MarginGrade = 'healthy' | 'thin' | 'low' | 'loss';

export interface RecipeLine {
  componentType: ItemType;
  componentId: string;
  qty: number;
}

export interface RecipeLineResponse {
  componentType: ItemType;
  componentId: string;
  qty: number | string;
}

export interface HppRecipeDetail extends RecipeLine {
  unitCost: number;
  subtotal: number;
}

export interface HppPreview {
  hppIdr: number;
  marginIdr: number;
  marginPercentage: number;
  marginPct: number;
  marginGrade: MarginGrade;
  recipeDetails: HppRecipeDetail[];
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  sellingPriceIdr: number;
  kind: ProductKind;
  isActive: boolean;
  deletedAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProductDetail extends Product {
  recipe: RecipeLineResponse[];
  hpp: HppPreview;
}

export type IngredientStatus = 'active' | 'low' | 'out_of_stock';

export interface Ingredient {
  id: string;
  sku: string;
  name: string;
  category: IngredientCategory;
  uom: Uom;
  purchasePriceIdr: number;
  purchaseUnitCost?: number;
  lastPurchaseUnitCost?: number | string;
  minStock: number | string;
  leadTimeDays?: number;
  supplierId?: string | null;
  supplierName?: string | null;
  qtyOnHand?: number | string;
  status?: IngredientStatus;
  createdAt?: string;
  updatedAt?: string;
}

export interface Supplier {
  id: string;
  name: string;
  phone?: string | null;
  email?: string | null;
  notes?: string | null;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}
