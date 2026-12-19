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
  picName: string;
  phone: string;
  email: string;
  address: string;
  category: string;
  leadTimeDays: number;
  paymentTerms: string;
  status: "Aktif" | "Nonaktif";
  notes?: string;
}

export interface SupplierFormValues {
  name: string;
  picName?: string;
  phone?: string;
  email?: string;
  address?: string;
  category?: string;
  leadTimeDays?: number | string;
  paymentTerms?: string;
  notes?: string;
}

export interface WarehouseItem {
  id: string;
  name: string;
  code: string;
  type:
    | "Central Dry Storage"
    | "Cold Storage / Chiller"
    | "Front Bar Station"
    | "Packaging Area";
  location: string;
  picName: string;
  temperature?: string;
  capacityUsedPercent: number;
  totalSku: number;
  status: "Aktif" | "Maintenance";
  notes?: string;
}

export interface WarehouseFormValues {
  name: string;
  code?: string;
  type?: WarehouseItem["type"];
  location?: string;
  picName?: string;
  temperature?: string;
  capacityUsedPercent?: number | string;
  totalSku?: number | string;
  notes?: string;
}
