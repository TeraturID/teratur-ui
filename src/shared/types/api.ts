// Standard API response contracts from backend (teratur-system)

export type { ApiResponse, PaginationMeta, ApiErrorDetail, ApiErrorResponse, PlanCode, Uom, PaymentMethod, PayStatus, OrderType, ExpenseCategory, IngredientCategory, ItemType } from "./common";
export type { User, Organization, Outlet, Warehouse, Subscription, SubscriptionDetails, NotificationPreferences, MeProfile, UserSession, LoginResponseData, RegisterStartResponseData, VerifyOtpResponseData } from "./auth";
export type { DashboardKPIs, DashboardMonthlyChartItem, DashboardLowStockItem, DashboardMenuPerformanceItem, DashboardRecentSale, DashboardData } from "./dashboard";
export type { ProductKind, MarginGrade, RecipeLine, RecipeLineResponse, HppRecipeDetail, HppPreview, Product, ProductDetail, IngredientStatus, Ingredient, Supplier } from "./products";
export type { Expense, ExpensesSummary, ExpensesSummaryData } from "./expenses";
export type { InventoryItem, StockMovement, WasteRecord, TransferLine, StockTransfer, StockOpname } from "./inventory";
export type { StaffRole, EmploymentType, StaffMember, Shift, PayrollStub } from "./staff";
export type { SaleItem, Sale, PosReceipt } from "./sales";
export type { AiMessage, AiChatResponse, AiConversation, AiContext } from "./ai";
export type { StockReportItem, ExportJobCreated, ExportJobStatus } from "./reports";
