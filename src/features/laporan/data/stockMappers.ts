import type { StockReportItem } from "@/shared/types/api";
import type { StockItem } from "../types";

const catMap: Record<string, string> = {
  dairy: "Susu & Olahan",
  coffee_bean: "Biji Kopi",
  syrup: "Sirup & Pemanis",
  packaging: "Kemasan",
  flavor_powder: "Bubuk Flavor",
  other: "Lainnya",
};

const statMap: Record<string, StockItem["statusStok"]> = {
  ok: "Aman",
  low: "Menipis",
  critical: "Kritis",
  overstock: "Overstock",
};

export const mapStockReportItems = (
  data: StockReportItem[] | undefined,
): StockItem[] =>
  (data ?? []).map((r) => {
    const rop =
      r.rop !== null && r.rop !== undefined ? Number(r.rop) : null;
    const daysToStockout =
      r.daysToStockout !== null && r.daysToStockout !== undefined
        ? Number(r.daysToStockout)
        : null;

    return {
      id: r.id,
      kodeBarang: r.sku,
      namaBarang: r.name,
      kategori: catMap[r.category] || "Lainnya",
      stokAwal: Number(r.stokAwal) || 0,
      masuk: Number(r.masuk) || 0,
      keluar: Number(r.keluar) || 0,
      stokAkhir: Number(r.stokAkhir) || 0,
      satuan: r.uom,
      stokMin: Number(r.minStock) || 0,
      biayaPerSatuan: Number(r.biayaPerSatuan) || 0,
      totalNilai: Number(r.totalNilai) || 0,
      statusStok: statMap[r.status] || "Aman",
      leadTimeHari: Number(r.leadTimeDays) || 0,
      pemakaianHarian: Number(r.dailyUsage) || 0,
      reorderPoint: rop ?? 0,
      ropTersedia: rop !== null,
      reorderRekomendasi: Number(r.reorderQty) || 0,
      supplier: r.supplierName || "-",
      estimasiHabisHari: daysToStockout,
    };
  });
