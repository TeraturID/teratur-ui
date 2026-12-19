// Standard API response contracts from backend (teratur-system)

export interface ApiResponse<T> {
  data: T;
  meta?: PaginationMeta;
  requestId?: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
}

export interface ApiErrorDetail {
  path: string;
  message: string;
}

export interface ApiErrorResponse {
  error: {
    code: string;
    message: string;
    details?: ApiErrorDetail[];
  };
  requestId?: string;
}

// ─── SHARED ENUMS ────────────────────────────────────────────────────────────

export type PlanCode =
  | 'Teratur Free'
  | 'Teratur Pro'
  | 'free_trial'
  | 'starter'
  | 'growth'
  | 'pro'
  | 'business';

export type Uom =
  | 'ml'
  | 'gram'
  | 'kg'
  | 'pcs'
  | 'liter'
  | 'botol'
  | 'karton'
  | 'pouch'
  | 'pack'
  | 'orang'
  | 'bulan';

export type PaymentMethod = 'qris' | 'cash' | 'debit' | 'bank_transfer';
export type PayStatus = 'paid' | 'unpaid' | 'credit';
export type OrderType = 'dine_in' | 'takeaway' | 'delivery';

export type ExpenseCategory =
  | 'raw_material'
  | 'packaging'
  | 'operational'
  | 'salary'
  | 'utilities'
  | 'equipment'
  | 'transport'
  | 'other';

export type IngredientCategory =
  | 'dairy'
  | 'coffee_bean'
  | 'syrup'
  | 'packaging'
  | 'flavor_powder'
  | 'other';

export type ItemType = 'ingredient' | 'finished_good';
