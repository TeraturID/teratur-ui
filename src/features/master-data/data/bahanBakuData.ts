import type { IngredientCategory } from "@/shared/types/api";
import type { BahanBakuItem } from "@/features/master-data/types";

export const CATEGORY_MAP_TO_UI: Record<string, string> = {
  dairy: "Susu & Olahan",
  coffee_bean: "Biji Kopi",
  syrup: "Sirup & Pemanis",
  packaging: "Kemasan",
  flavor_powder: "Bubuk Flavor",
};

export const CATEGORY_MAP_TO_API: Record<string, IngredientCategory> = {
  "Susu & Olahan": "dairy",
  "Biji Kopi": "coffee_bean",
  "Sirup & Pemanis": "syrup",
  Kemasan: "packaging",
  "Bubuk Flavor": "flavor_powder",
};

export const initialBahanBakuData: BahanBakuItem[] = [
  {
    id: "1",
    sku: "BB-001",
    nama: "Fresh Milk Pasteurisasi 1L",
    kategori: "Susu & Olahan",
    satuan: "ml",
    hargaBeli: 18500,
    stokMinimal: 10000,
    pemasok: "PT Greenfield Indonesia",
    status: "Aktif",
  },
  {
    id: "2",
    sku: "BB-002",
    nama: "Biji Kopi Arabica House Blend 1kg",
    kategori: "Biji Kopi",
    satuan: "gram",
    hargaBeli: 155000,
    stokMinimal: 2000,
    pemasok: "Kopi Nusantara Roastery",
    status: "Aktif",
  },
  {
    id: "3",
    sku: "BB-003",
    nama: "Sirup Aren Organik 1L",
    kategori: "Sirup & Pemanis",
    satuan: "ml",
    hargaBeli: 42000,
    stokMinimal: 3000,
    pemasok: "CV Aren Makmur",
    status: "Aktif",
  },
  {
    id: "4",
    sku: "BB-004",
    nama: "Paper Cup 16oz + Lid",
    kategori: "Kemasan",
    satuan: "pcs",
    hargaBeli: 950,
    stokMinimal: 500,
    pemasok: "PT Packindo Utama",
    status: "Hampir Habis",
  },
  {
    id: "5",
    sku: "BB-005",
    nama: "Bubuk Matcha Premium 500g",
    kategori: "Bubuk Flavor",
    satuan: "gram",
    hargaBeli: 125000,
    stokMinimal: 1000,
    pemasok: "Japan Tea Import",
    status: "Habis",
  },
];
