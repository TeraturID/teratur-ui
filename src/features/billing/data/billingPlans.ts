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
      "Hingga 5 Akun Staf",
      "20 Kuota AI / hari",
      "Laporan Transaksi Harian",
      "Manajemen Bahan Baku",
    ],
    cta: "Pilih Starter",
  },
  {
    id: "growth",
    name: "Growth",
    desc: "Untuk bisnis yang mulai mengelola persediaan serius.",
    monthly: "Rp 249.000",
    annual: "Rp 199.000",
    features: [
      "Transfer Stok Antar Outlet",
      "Stock Opname & Catat Waste",
      "Re-Order Point (ROP)",
      "Hingga 25 Akun Staf",
      "200 Kuota AI / hari",
    ],
    cta: "Pilih Growth",
  },
  {
    id: "pro",
    name: "Pro Business",
    desc: "Solusi komplit untuk kafe bertumbuh pesat.",
    monthly: "Rp 349.000",
    annual: "Rp 279.000",
    features: [
      "Unlimited Akun Staf & Shift",
      "1.000 Kuota AI / hari",
      "Laba Bersih termasuk Biaya Operasional",
      "Kalkulasi HPP & Margin Resep",
      "Multi Outlet",
    ],
    cta: "Pilih Pro",
    highlight: true,
  },
  {
    id: "business",
    name: "Enterprise Scale",
    desc: "Jaringan franchise, chain resto & central kitchen.",
    monthly: "Rp 899.000",
    annual: "Rp 719.000",
    features: [
      "5.000 Kuota AI / hari",
      "Semua Fitur Growth & Pro",
      "Dedicated Account Manager & SLA 99.9%",
    ],
    cta: "Pilih Enterprise",
  },
];
