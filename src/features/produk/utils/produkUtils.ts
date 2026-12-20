import type { MarginInfo, MockProductItem } from "@/features/produk/types";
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

export const mapProductToItem = (p: Product): MockProductItem => {
  const sellingPrice = Number(p.sellingPriceIdr) || 0;
  const mockHpp = Math.round(sellingPrice * 0.35);
  const margin =
    sellingPrice > 0 ? ((sellingPrice - mockHpp) / sellingPrice) * 100 : 0;
  return {
    id: p.id,
    sku: p.sku || `P-${p.id.slice(0, 6)}`,
    nama: p.name,
    kategori: p.category || "Umum",
    hargaJual: sellingPrice,
    hppEstimasi: mockHpp,
    marginPersen: Math.round(margin * 10) / 10,
    status: p.isActive ? "Aktif" : "Nonaktif",
    jenis:
      p.kind === "made_to_order"
        ? "Diracik saat order"
        : "Barang Jadi / Siap Jual",
    resep: [
      {
        namaBahan: "Komposisi Resep Utama",
        qty: 1,
        satuan: "porsi",
        biayaSubtotal: mockHpp,
      },
    ],
  };
};
