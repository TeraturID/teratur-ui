import type { StockReportItem } from "@/shared/types/api";
import type { StockItem } from "../types";
import { initialStockReports } from "./initialStockReports";

const catMap: Record<string, string> = {
  dairy: "Susu & Olahan",
  coffee_bean: "Biji Kopi",
  syrup: "Sirup & Pemanis",
  packaging: "Kemasan",
  flavor_powder: "Bubuk Flavor",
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
  data && data.length > 0
    ? data.map((r) => ({
        id: r.id,
        kodeBarang: r.sku,
        namaBarang: r.name,
        kategori: catMap[r.category] || "Bahan Baku",
        stokAwal: Number(r.stokAwal) || 0,
        masuk: Number(r.masuk) || 0,
        keluar: Number(r.keluar) || 0,
        stokAkhir: Number(r.stokAkhir) || 0,
        satuan: r.uom,
        stokMin: Number(r.minStock) || 0,
        biayaPerSatuan: Number(r.biayaPerSatuan) || 0,
        totalNilai: Number(r.totalNilai) || 0,
        statusStok: statMap[r.status] || "Aman",
        leadTimeHari: Number(r.leadTimeDays) || 3,
        pemakaianHarian: Number(r.dailyUsage) || 1,
        reorderPoint: Number(r.rop) || 10,
        reorderRekomendasi: Number(r.reorderQty) || 0,
        supplier: r.supplierName || "Supplier Mitra",
        estimasiHabisHari: Number(r.daysToStockout) || 7,
      }))
    : initialStockReports;
