import type { InventoryItem } from "@/features/inventori/types";

export const INITIAL_INVENTORY: InventoryItem[] = [
  { id: "1", sku: "BB-001", namaBarang: "Fresh Milk Pasteurisasi 1L", tipe: "Bahan Baku", lokasiGudang: "Chiller Utama A-1", stokFisik: 45000, stokTersedia: 42000, stokMinimum: 10000, satuan: "ml", statusStok: "Aman" },
  { id: "2", sku: "BB-002", namaBarang: "Biji Kopi Arabica House Blend 1kg", tipe: "Bahan Baku", lokasiGudang: "Rak Dry Storage B-2", stokFisik: 8500, stokTersedia: 8000, stokMinimum: 2000, satuan: "gram", statusStok: "Aman" },
  { id: "3", sku: "BB-004", namaBarang: "Paper Cup 16oz + Lid", tipe: "Bahan Baku", lokasiGudang: "Rak Packaging C-1", stokFisik: 650, stokTersedia: 600, stokMinimum: 500, satuan: "pcs", statusStok: "Menipis" },
  { id: "4", sku: "PRD-010", namaBarang: "Bottled Cold Brew 250ml", tipe: "Barang Jadi / Produk", lokasiGudang: "Display Chiller Front", stokFisik: 12, stokTersedia: 10, stokMinimum: 15, satuan: "botol", statusStok: "Menipis" },
  { id: "5", sku: "BB-005", namaBarang: "Bubuk Matcha Premium 500g", tipe: "Bahan Baku", lokasiGudang: "Rak Dry Storage B-3", stokFisik: 0, stokTersedia: 0, stokMinimum: 1000, satuan: "gram", statusStok: "Kritis / Habis" },
];
