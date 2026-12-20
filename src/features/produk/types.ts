export interface RecipeRow {
  id: number;
  bahanSku: string;
  qty: string;
}

export interface BahanDbItem {
  sku: string;
  nama: string;
  satuan: string;
  biaya: number;
}

export interface MarginInfo {
  laba: number;
  pct: number;
  color: string;
  tint: string;
  label: string;
}

export interface ProductItem {
  id: string;
  sku: string;
  nama: string;
  kategori: string;
  hargaJual: number;
  status: "Aktif" | "Nonaktif";
  jenis: "Diracik saat order" | "Barang Jadi / Siap Jual" | "Pre-Order";
}

export interface ProductEditFormValues {
  nama: string;
  kategori: string;
  hargaJual: number;
  status: boolean;
}
