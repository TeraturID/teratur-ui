import type { StockOpname, StockTransfer } from "@/shared/types/api";

export type InventoryType = "Bahan Baku" | "Barang Jadi / Produk";
export type InventoryStockStatus = "Aman" | "Menipis" | "Kritis / Habis";

export interface InventoryItem {
  id: string;
  sku: string;
  namaBarang: string;
  tipe: InventoryType;
  lokasiGudang: string;
  stokFisik: number;
  stokTersedia: number;
  stokMinimum: number;
  satuan: string;
  statusStok: InventoryStockStatus;
}

export interface StockAdjustmentFormValues {
  sku: string;
  jenis: "MASUK" | "KELUAR";
  jumlah: number;
  catatan?: string;
}

export interface TransferItem {
  id: string;
  noTransfer: string;
  waktu: string;
  gudangAsal: string;
  gudangTujuan: string;
  namaBarang: string;
  jumlah: number;
  satuan: string;
  petugas: string;
  status: "Selesai" | "Dalam Pengiriman" | "Dibatalkan";
}

export interface StockOpnameItem {
  id: string;
  tanggal: string;
  kodeBarang: string;
  namaBarang: string;
  stokSistem: number;
  stokFisik: number;
  selisih: number;
  satuan: string;
  keterangan: string;
  petugas: string;
  status: "Disetujui" | "Pending Review";
}

export interface WasteItem {
  id: string;
  tanggal: string;
  namaBarang: string;
  jumlah: number;
  satuan: string;
  alasan: "Kadaluwarsa" | "Rusak / Pecah" | "Hasil Trial/Gagal" | "Hilang";
  kerugianRp: number;
  petugas: string;
}

export type PersediaanTab = "transfer" | "opname" | "waste";

export interface TransferFormValues {
  gudangAsal: string;
  gudangTujuan: string;
  namaBarang: string;
  jumlah: number;
  satuan: string;
}

export interface OpnameFormValues {
  kodeBarang: string;
  namaBarang: string;
  stokSistem: number;
  stokFisik: number;
  satuan: string;
  keterangan?: string;
}

export interface WasteFormValues {
  namaBarang: string;
  jumlah: number;
  satuan: string;
  alasan: WasteItem["alasan"];
  kerugianRp: number;
}

export interface TransferApiExtras {
  fromWarehouseName?: string | null;
  toWarehouseName?: string | null;
}

export type TransferApiItem = StockTransfer & TransferApiExtras;

export interface OpnameApiExtras {
  itemSku?: string | null;
  itemName?: string | null;
}

export type OpnameApiItem = StockOpname & OpnameApiExtras;
