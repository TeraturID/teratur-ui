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

// ─── AUTH & IDENTITY ─────────────────────────────────────────────────────────

export interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  jobTitle?: string | null;
  avatarUrl?: string | null;
  status?: string;
}

export interface Organization {
  id: string;
  name: string;
  country?: string;
  province?: string;
  city?: string;
  registerBusinessType?: string;
  acceptedTermsAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface Outlet {
  id: string;
  organizationId?: string;
  name: string;
  businessType?: string;
  address?: string | null;
  city?: string | null;
  phone?: string | null;
  isActive?: boolean;
  deletedAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface Warehouse {
  id: string;
  organizationId?: string;
  outletId: string;
  name: string;
  code: string;
  isDefault: boolean;
  createdAt?: string;
}

export interface Subscription {
  planCode: PlanCode;
  status: 'active' | 'trialing' | 'past_due' | 'expired' | string;
  expiresAt?: string;
}

export interface SubscriptionDetails {
  planCode: PlanCode;
  status: string;
  outletLimit: number | null;
  trialEndsAt: string | null;
  currentPeriodEnd: string | null;
  features: {
    transfers: boolean;
    opname: boolean;
    waste: boolean;
    rop: boolean;
    aiDailyLimit: number;
    staffLimit: number | null;
    nettProfitIncludesOpex: boolean;
  };
}

export interface NotificationPreferences {
  lowStock: boolean;
  dailyReport: boolean;
  newTransaction: boolean;
  unpaidReminder: boolean;
}

export interface MeProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  jobTitle?: string | null;
  avatarUrl?: string | null;
  status: string;
  notificationPreferences: NotificationPreferences;
  activeSessionsCount: number;
}

export interface UserSession {
  id: string;
  organizationId?: string;
  organizationName?: string;
  userAgent?: string | null;
  ipAddress?: string | null;
  expiresAt?: string;
  createdAt?: string;
  [key: string]: unknown;
}

export interface LoginResponseData {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  user: User;
  organization: Organization;
  outlet: Outlet;
  subscription: Subscription;
}

export interface RegisterStartResponseData {
  registrationId: string;
  email: string;
  otpExpiresAt: string;
}

export interface VerifyOtpResponseData {
  onboardingToken: string;
  expiresIn: number;
}

// ─── DASHBOARD ───────────────────────────────────────────────────────────────

export interface DashboardKPIs {
  omsetNetIdr: number;
  omsetGrossIdr: number;
  trxCount: number;
  cogsIdr: number;
  cogsRatioPct: number;
  nettProfitIdr: number;
  nettMarginPct: number;
  criticalSkuCount: number;
  wasteIdr: number;
  wastePct: number;
  trends: {
    omsetPct: number;
    cogsPct: number;
    profitPct: number;
  };
}

export interface DashboardMonthlyChartItem {
  month: string; // e.g. "2026-11"
  omsetIdr: number;
  cogsIdr: number;
  profitIdr: number;
}

export interface DashboardLowStockItem {
  id: string;
  name: string;
  currentQty: number;
  minStock: number;
  uom: Uom;
  supplierName?: string | null;
  status: 'critical' | 'low' | 'overstock';
  burnRatePerDay: number;
}

export interface DashboardMenuPerformanceItem {
  name: string;
  category?: string;
  soldCount: number;
  sellingPriceIdr: number;
  cogsIdr: number;
  grossProfitIdr: number;
  marginPct: number | null;
}

export interface DashboardRecentSale {
  id: string;
  noNota: string;
  totalIdr: number;
  paymentMethod: PaymentMethod;
  soldAt: string;
}

export interface DashboardData {
  kpis: DashboardKPIs;
  chart: DashboardMonthlyChartItem[];
  lowStock: DashboardLowStockItem[];
  menuPerformance: DashboardMenuPerformanceItem[];
  recentSales: DashboardRecentSale[];
}

// ─── PRODUCTS & INGREDIENTS ──────────────────────────────────────────────────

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

// ─── EXPENSES ────────────────────────────────────────────────────────────────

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

// ─── INVENTORY ───────────────────────────────────────────────────────────────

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

// ─── STAFF, SHIFTS & PAYROLL ─────────────────────────────────────────────────

export type StaffRole =
  | 'store_manager'
  | 'head_barista'
  | 'barista'
  | 'cashier'
  | 'cook'
  | 'helper';

export type EmploymentType = 'full_time' | 'part_time' | 'contract';

export interface StaffMember {
  id: string;
  name: string;
  staffRole: StaffRole;
  employmentType: EmploymentType;
  phone?: string | null;
  email?: string | null;
  baseSalaryIdr?: number;
  allowanceIdr?: number;
  joinedOn?: string;
  isActive: boolean;
  outletName?: string | null;
  totalSalesHandledIdr?: number;
  totalTrx?: number;
  createdAt?: string;
}

export interface Shift {
  id: string;
  organizationId?: string;
  outletId?: string;
  staffId?: string | null;
  shiftName: 'morning' | 'evening';
  status: 'open' | 'closed' | 'balanced' | 'variance';
  startingCashIdr: number;
  cashSalesIdr?: number;
  qrisSalesIdr?: number;
  expectedCashIdr?: number;
  endingCashIdr?: number | null;
  actualPhysicalCashIdr?: number | null;
  varianceIdr?: number | null;
  differenceIdr?: number | null;
  notes?: string | null;
  openedByName?: string | null;
  cashierStaffName?: string | null;
  openedAt: string;
  closedAt?: string | null;
}

export interface PayrollStub {
  id: string;
  staffId: string;
  staffName?: string | null;
  periodStart: string;
  periodEnd: string;
  baseSalaryIdr: number;
  bonusIdr: number;
  deductionsIdr: number;
  totalNetIdr: number;
  notes?: string | null;
  createdAt?: string;
}

// ─── SALES & POS ─────────────────────────────────────────────────────────────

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

// ─── AI ──────────────────────────────────────────────────────────────────────

export interface AiMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  text: string;
  createdAt: string;
  suggestions?: string[] | null;
}

export interface AiChatResponse {
  conversationId: string;
  message: AiMessage;
}

export interface AiConversation {
  id: string;
  messages: AiMessage[];
}

export interface AiContext {
  period: { from: string; to: string };
  financials: {
    omsetNetIdr: number;
    cogsIdr: number;
    grossProfitIdr: number;
    grossMarginPct: number;
    opexIdr: number;
    nettProfitIdr: number;
    nettMarginPct: number;
    wasteLossIdr: number;
  };
  lowStockItems: Array<{
    name: string;
    qtyOnHand: number | string;
    uom: string;
    [key: string]: unknown;
  }>;
  topProducts: Array<{
    name: string;
    totalQty: number;
    totalSalesIdr: number;
  }>;
  topExpenseCategories: Array<{
    category: string;
    totalIdr: number;
    [key: string]: unknown;
  }>;
}

// ─── REPORTS ─────────────────────────────────────────────────────────────────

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
