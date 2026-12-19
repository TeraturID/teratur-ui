import type { Dayjs } from "dayjs";

export interface PengeluaranFormValues {
  tanggal?: Dayjs;
  namaBarang?: string;
  kategori?: string;
  jumlah?: number;
  satuan?: string;
  hargaSatuan?: number;
  pemasok?: string;
  metodeBayar?: string;
  statusBayar?: string;
  catatan?: string;
}

export type StatusBayar = "Lunas" | "Belum Bayar" | "Kredit";

export type KategoriPengeluaran =
  | "Bahan Baku"
  | "Kemasan & Packaging"
  | "Biaya Operasional"
  | "Gaji & Upah"
  | "Utilitas (Listrik/Air/Gas)"
  | "Peralatan & Inventaris"
  | "Transportasi & Logistik"
  | "Lain-lain";

export type MetodeBayar = "Tunai" | "Transfer Bank" | "QRIS" | "Kartu Debit";

export interface PengeluaranItem {
  id: string;
  tanggal: string;
  namaBarang: string;
  kategori: KategoriPengeluaran;
  jumlah: number;
  satuan: string;
  hargaSatuan: number;
  totalHarga: number;
  pemasok: string;
  metodeBayar: MetodeBayar;
  statusBayar: StatusBayar;
  catatan?: string;
  inputMethod?: "MANUAL" | "AI_RECEIPT";
  receiptImageUrl?: string;
  receiptConfidence?: number;
  receiptNumber?: string;
}

export interface DummyReceiptPreset {
  id: string;
  title: string;
  subtitle: string;
  merchant: string;
  address: string;
  date: string;
  category: KategoriPengeluaran;
  namaBarang: string;
  jumlah: number;
  satuan: string;
  hargaSatuan: number;
  totalHarga: number;
  metodeBayar: MetodeBayar;
  confidence: number;
  receiptNumber: string;
  svgDataUri: string;
}

export type FilterTanggal = "hari-ini" | "kemarin" | "semua";
export type ActiveTab = "manual" | "ai_scan";
export type ScanStep = "select" | "scanning" | "verify";
