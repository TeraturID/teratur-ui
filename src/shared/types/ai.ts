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
