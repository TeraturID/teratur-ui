import type { InvoiceRecord } from "@/features/billing/types";

export const DEFAULT_INVOICES: InvoiceRecord[] = [
  {
    id: "INV-01",
    invoiceNo: "INV/20260801/PRO/0091",
    date: "01 Agu 2026",
    planName: "Paket Bisnis Pro (Bulanan)",
    amount: 349000,
    paymentMethod: "BCA Virtual Account",
    status: "Lunas",
  },
  {
    id: "INV-02",
    invoiceNo: "INV/20260701/PRO/0042",
    date: "01 Jul 2026",
    planName: "Paket Bisnis Pro (Bulanan)",
    amount: 349000,
    paymentMethod: "QRIS Dinamis",
    status: "Lunas",
  },
  {
    id: "INV-03",
    invoiceNo: "INV/20260601/PRO/0011",
    date: "01 Jun 2026",
    planName: "Paket Bisnis Pro (Bulanan)",
    amount: 349000,
    paymentMethod: "BCA Virtual Account",
    status: "Lunas",
  },
];
