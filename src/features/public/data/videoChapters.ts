export interface ChapterData {
  id: number;
  pillTitle: string;
  chapterTitle: string;
  fileName: string;
  stepBadge: string;
  startTime: number; // in seconds
  caption: string;
  codeSnippet: string;
  badgeColor: string;
  previewType: "pos" | "deduction" | "jit" | "pnl";
}

export const TOTAL_DURATION = 200; // 03:20 in seconds

export const CHAPTERS: ChapterData[] = [
  {
    id: 0,
    pillTitle: "01. Kasir POS",
    chapterTitle: "Bab 01 — Kasir POS & Transaksi Multi-Metode Cepat",
    fileName: "01-pos-checkout.tsx",
    stepBadge: "LANGKAH 1 / 4",
    startTime: 0,
    badgeColor: "bg-emerald-500",
    caption:
      "Input pesanan pelanggan dalam 3 detik, otomatis kalkulasi diskon & integrasi cetak struk kasir.",
    codeSnippet: `// Kasir Teratur: Checkout instan dengan Auto HPP
await teraturPOS.processCheckout({
  orderId: "TRX-2026-089",
  items: ["1x Kopi Latte", "1x Croissant"],
  payment: "QRIS_INSTANT",
  autoPrintReceipt: true
});`,
    previewType: "pos",
  },
  {
    id: 1,
    pillTitle: "02. Auto Deduction",
    chapterTitle: "Bab 02 — Auto Stock Deduction & Perhitungan Resep HPP",
    fileName: "02-auto-deduction.ts",
    stepBadge: "LANGKAH 2 / 4",
    startTime: 50,
    badgeColor: "bg-sky-500",
    caption:
      "Stok bahan baku terpotong presisi per gram saat kasir mencetak struk transaksi tanpa hitung manual.",
    codeSnippet: `// Potong stok real-time per gram bahan resep
inventoryEngine.deductRecipe({
  espressoBeans: -18, // gram
  freshMilk: -150,    // ml
  paperCup8oz: -1,    // pcs
  recalculateHPP: true // Update margin
});`,
    previewType: "deduction",
  },
  {
    id: 2,
    pillTitle: "03. Stok JIT",
    chapterTitle: "Bab 03 — Just-In-Time (JIT) & Peringatan Stok Minimum",
    fileName: "03-jit-replenishment.ts",
    stepBadge: "LANGKAH 3 / 4",
    startTime: 100,
    badgeColor: "bg-amber-500",
    caption:
      "Notifikasi otomatis saat stok bahan baku mendekati batas minimum dan rekomendasi PO ke supplier.",
    codeSnippet: `// Monitoring ambang batas stok otomatis (JIT)
if (currentStock <= safetyStockLimit) {
  alerts.triggerSupplierPO({
    supplier: "Susu Barista Prima",
    reorderQty: 24, // liter
    status: "AUTO_PO_READY"
  });
}`,
    previewType: "jit",
  },
  {
    id: 3,
    pillTitle: "04. Laporan Finansial",
    chapterTitle: "Bab 04 — Laporan Keuangan, Omzet & Laba Bersih Real-Time",
    fileName: "04-financial-report.ts",
    stepBadge: "LANGKAH 4 / 4",
    startTime: 150,
    badgeColor: "bg-emerald-400",
    caption:
      "Rekapitulasi penjualan kotor, HPP, waste bahan, dan laba bersih tersaji otomatis setiap akhir shift.",
    codeSnippet: `// Rekap laporan omzet & laba bersih harian
const shiftReport = financeEngine.generateReport({
  grossRevenue: "Rp 4.850.000",
  totalHPP: "Rp 1.455.000",
  netProfit: "Rp 3.395.000",
  wasteCost: "Rp 0"
});`,
    previewType: "pnl",
  },
];
