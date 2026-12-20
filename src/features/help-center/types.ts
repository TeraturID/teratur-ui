export type FaqCategory =
  | "Kasir & POS"
  | "Persediaan & Stok"
  | "Laporan & Omset"
  | "Akun & Langganan";

export interface FAQItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
}

export interface QuickGuide {
  id: string;
  title: string;
  description: string;
  duration: string;
  iconColor: string;
  route: string;
}
