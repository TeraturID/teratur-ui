import type { ExtractedReceiptData } from "@/features/chat-ai/types";

const TODAY = new Date().toLocaleDateString("id-ID", {
  day: "2-digit",
  month: "long",
  year: "numeric",
});

export const DEMO_RECEIPTS: ExtractedReceiptData[] = [
  {
    merchant: "Kopi Nusantara Roastery",
    date: TODAY,
    itemName: "Biji Kopi Arabica Aceh Gayo Premium",
    qty: 3,
    satuan: "kg",
    hargaSatuan: 155000,
    total: 465000,
    metodeBayar: "Transfer Bank BCA",
    confidence: 98,
    receiptNumber: "INV-2026/09/ROAST-8812",
  },
  {
    merchant: "PT Greenfield Dairy Indonesia",
    date: TODAY,
    itemName: "Fresh Milk Pasteurisasi 1L",
    qty: 20,
    satuan: "Liter",
    hargaSatuan: 18500,
    total: 370000,
    metodeBayar: "QRIS Dinamis",
    confidence: 96,
    receiptNumber: "GF-INV-89102",
  },
  {
    merchant: "PT Packindo Utama Mandiri",
    date: TODAY,
    itemName: "Paper Cup 16oz + Lid Ulir",
    qty: 500,
    satuan: "pcs",
    hargaSatuan: 950,
    total: 475000,
    metodeBayar: "Kas Tunai",
    confidence: 94,
    receiptNumber: "PCK-STRUK-44109",
  },
];
