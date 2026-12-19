import type { PlanTier } from "@/features/billing/types";

export const PLAN_TIERS: PlanTier[] = [
  {
    id: "starter",
    name: "Starter F&B",
    desc: "Cocok untuk gerai tunggal & kedai baru buka.",
    monthly: "Rp 149.000",
    annual: "Rp 119.000",
    features: [
      "1 Outlet Utama",
      "2 Akun Kasir POS",
      "Laporan Transaksi Harian",
      "Manajemen Bahan Baku",
    ],
    cta: "Pilih Starter",
  },
  {
    id: "pro",
    name: "Pro Business",
    desc: "Solusi komplit untuk kafe bertumbuh pesat.",
    monthly: "Rp 349.000",
    annual: "Rp 279.000",
    features: [
      "Hingga 5 Cabang Outlet",
      "Unlimited Akun Kasir & Shift",
      "500 Scan AI Struk Belanja",
      "Kalkulasi HPP & Margin Resep",
      "Transfer Stok & Stock Opname",
    ],
    cta: "Sedang Aktif",
    highlight: true,
    current: true,
  },
  {
    id: "enterprise",
    name: "Enterprise Scale",
    desc: "Jaringan franchise, chain resto & central kitchen.",
    monthly: "Rp 899.000",
    annual: "Rp 719.000",
    features: [
      "Unlimited Outlet Cabang",
      "Unlimited AI Struk Belanja",
      "Central Kitchen Logistics",
      "Dedicated Account Manager & SLA 99.9%",
    ],
    cta: "Upgrade ke Enterprise",
  },
];
