export interface BahanBakuItem {
  id: string;
  sku: string;
  nama: string;
  kategori: string;
  satuan: string;
  hargaBeli: number;
  stokMinimal: number;
  pemasok: string;
  status: "Aktif" | "Hampir Habis" | "Habis";
}

export interface BahanBakuFormValues {
  sku: string;
  nama: string;
  kategori: string;
  satuan: string;
  hargaBeli: number;
  stokMinimal: number;
  pemasok?: string;
}

export interface SupplierItem {
  id: string;
  name: string;
  phone: string;
  email: string;
  notes: string;
  status: "Aktif" | "Nonaktif";
}

export interface SupplierFormValues {
  name: string;
  phone?: string;
  email?: string;
  notes?: string;
}

export interface WarehouseItem {
  id: string;
  name: string;
  code: string;
  isDefault: boolean;
}

export interface WarehouseFormValues {
  name: string;
  code: string;
  isDefault?: boolean;
}
