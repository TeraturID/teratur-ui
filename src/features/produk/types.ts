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

export interface MockProductItem {
  id: string;
  sku: string;
  nama: string;
  kategori: string;
  hargaJual: number;
  hppEstimasi: number;
  marginPersen: number;
  status: "Aktif" | "Nonaktif";
  jenis: "Diracik saat order" | "Barang Jadi / Siap Jual";
  resep: {
    namaBahan: string;
    qty: number;
    satuan: string;
    biayaSubtotal: number;
  }[];
}

export interface ProductEditFormValues {
  nama: string;
  kategori: string;
  hargaJual: number;
  status: boolean;
}
