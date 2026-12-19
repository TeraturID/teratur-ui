import { today } from "@/features/pengeluaran/data/constants";
import type { DummyReceiptPreset } from "@/features/pengeluaran/types";

export const createUploadedReceiptPreset = (
  fileName: string,
  base64Url: string,
): DummyReceiptPreset => ({
  id: `custom-${Date.now()}`,
  title: "Foto Struk yang Diunggah",
  subtitle: fileName,
  merchant: "Supplier Mitra Usaha (Terbaca AI)",
  address: "Kawasan Niaga Outlet",
  date: today,
  category: "Bahan Baku",
  namaBarang: "Pembelian Bahan Baku / Stok Toko",
  jumlah: 10,
  satuan: "unit",
  hargaSatuan: 28500,
  totalHarga: 285000,
  metodeBayar: "QRIS",
  confidence: 95,
  receiptNumber: `AI-${Date.now().toString().slice(-6)}`,
  svgDataUri: base64Url,
});
