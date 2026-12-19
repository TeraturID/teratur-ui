export interface InvoiceRecord {
  id: string;
  invoiceNo: string;
  date: string;
  planName: string;
  amount: number;
  paymentMethod: string;
  status: "Lunas" | "Pending" | "Gagal";
}

export interface PlanTier {
  id: string;
  name: string;
  desc: string;
  monthly: string;
  annual: string;
  features: string[];
  cta: string;
  highlight?: boolean;
  current?: boolean;
}
