import type { InventoryItem as ApiInventoryItem } from "@/shared/types/api";
import type {
  InventoryItem,
  InventoryStockStatus,
} from "@/features/inventori/types";

export const mapApiInventoryItem = (item: ApiInventoryItem): InventoryItem => {
  let statusStok: InventoryStockStatus = "Aman";
  const min = Number(item.minStock) || 0;
  const onHand = Number(item.qtyOnHand) || 0;
  if (onHand === 0) statusStok = "Kritis / Habis";
  else if (onHand <= min) statusStok = "Menipis";

  return {
    id: item.id,
    sku: item.sku || `SKU-${item.id.slice(0, 6)}`,
    namaBarang: item.name,
    tipe: item.itemType === "ingredient" ? "Bahan Baku" : "Barang Jadi / Produk",
    lokasiGudang: item.warehouseName || "Gudang Utama",
    stokFisik: onHand,
    stokTersedia: Number(item.qtyAvailable) || onHand,
    stokMinimum: min,
    satuan: item.uom,
    statusStok,
  };
};
