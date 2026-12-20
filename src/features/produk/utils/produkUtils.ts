import type { MarginInfo, ProductItem } from "@/features/produk/types";
import type { Product } from "@/shared/types/api";

export const formatRupiah = (n: number) =>
  "Rp " + Math.round(n).toLocaleString("id-ID");

export const getMarginInfo = (
  hppValue: number,
  hargaValue: number
): MarginInfo => {
  const laba = hargaValue - hppValue;
  const pct = hargaValue > 0 ? (laba / hargaValue) * 100 : 0;
  let color: string, tint: string, label: string;
  if (pct >= 40) {
    color = "#48C92B";
    tint = "#ECFAE9";
    label = "Margin Sehat";
  } else if (pct >= 20) {
    color = "#D97706";
    tint = "#FEF3C7";
    label = "Margin Tipis";
  } else {
    color = "#DC2626";
    tint = "#FEE2E2";
    label = pct < 0 ? "Rugi" : "Margin Rendah";
  }
  return { laba, pct, color, tint, label };
};

const kindLabelMap: Record<string, ProductItem["jenis"]> = {
  made_to_order: "Diracik saat order",
  finished_good: "Barang Jadi / Siap Jual",
  pre_order: "Pre-Order",
};

export const mapProductToItem = (p: Product): ProductItem => ({
  id: p.id,
  sku: p.sku || "-",
  nama: p.name,
  kategori: p.category || "Umum",
  hargaJual: Number(p.sellingPriceIdr) || 0,
  status: p.isActive ? "Aktif" : "Nonaktif",
  jenis: kindLabelMap[p.kind] || "Barang Jadi / Siap Jual",
});
