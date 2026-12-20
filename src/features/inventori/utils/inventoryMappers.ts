import type { InventoryItem as ApiInventoryItem } from "@/shared/types/api";
import type {
  InventoryItem,
  InventoryStockStatus,
} from "@/features/inventori/types";

const statusMap: Record<string, InventoryStockStatus> = {
  ok: "Aman",
  low: "Menipis",
  critical: "Kritis / Habis",
};

export const mapApiInventoryItem = (item: ApiInventoryItem): InventoryItem => {
  const min = Number(item.minStock) || 0;
  const onHand = Number(item.qtyOnHand) || 0;
  let statusStok: InventoryStockStatus =
    statusMap[item.status] ||
    (onHand === 0
      ? "Kritis / Habis"
      : onHand <= min
        ? "Menipis"
        : "Aman");

  if (!statusMap[item.status]) {
    if (onHand === 0) statusStok = "Kritis / Habis";
    else if (onHand <= min) statusStok = "Menipis";
    else statusStok = "Aman";
  }

  return {
    id: item.id,
    sku: item.sku || "-",
    namaBarang: item.name,
    tipe:
      item.itemType === "ingredient" ? "Bahan Baku" : "Barang Jadi / Produk",
    lokasiGudang: item.warehouseName || "-",
    stokFisik: onHand,
    stokTersedia:
      item.qtyAvailable === undefined ? onHand : Number(item.qtyAvailable),
    stokMinimum: min,
    satuan: item.uom,
    statusStok,
  };
};
