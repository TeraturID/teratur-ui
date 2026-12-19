import type {
  StockOpname,
  StockTransfer,
  WasteRecord,
} from "@/shared/types/api";
import type {
  OpnameApiItem,
  StockOpnameItem,
  TransferApiItem,
  TransferItem,
  WasteItem,
} from "@/features/inventori/types";

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export const mapTransfer = (t: StockTransfer): TransferItem => {
  const ext = t as TransferApiItem;
  return {
    id: t.id,
    noTransfer: t.noTransfer || `TRF-${t.id.slice(0, 6)}`,
    waktu: formatDate(t.createdAt),
    gudangAsal: ext.fromWarehouseName || "Gudang Utama",
    gudangTujuan: ext.toWarehouseName || "Outlet Teratur",
    namaBarang: t.lines?.[0]
      ? `Transfer (${t.lines.length} Item)`
      : "Transfer Stok",
    jumlah: t.lines?.[0]?.qty ? Number(t.lines[0].qty) : 1,
    satuan: (t.lines?.[0]?.uom as string) || "item",
    petugas: t.actorName || "Julian Firmansyah",
    status:
      t.status === "completed"
        ? "Selesai"
        : t.status === "in_transit"
        ? "Dalam Pengiriman"
        : "Dibatalkan",
  };
};

export const mapOpname = (o: StockOpname): StockOpnameItem => {
  const ext = o as OpnameApiItem;
  return {
    id: o.id,
    tanggal: formatDate(o.createdAt),
    kodeBarang: ext.itemSku || `ITM-${o.itemId?.slice(0, 5) || "01"}`,
    namaBarang: ext.itemName || "Bahan Baku",
    stokSistem: Number(o.systemQty) || 0,
    stokFisik: Number(o.physicalQty) || 0,
    selisih: Number(o.varianceQty) || 0,
    satuan: o.uom,
    keterangan: o.notes || "-",
    petugas: o.actorName || "Julian Firmansyah",
    status: o.status === "approved" ? "Disetujui" : "Pending Review",
  };
};

const REASON_MAP: Record<string, WasteItem["alasan"]> = {
  expired: "Kadaluwarsa",
  damaged: "Rusak / Pecah",
  trial_fail: "Hasil Trial/Gagal",
  lost: "Hilang",
};

export const mapWaste = (w: WasteRecord): WasteItem => ({
  id: w.id,
  tanggal: formatDate(w.createdAt),
  namaBarang: w.itemName || "Bahan Inventaris",
  jumlah: Number(w.qty) || 0,
  satuan: w.uom,
  alasan: REASON_MAP[w.reason] || "Rusak / Pecah",
  kerugianRp: Number(w.lossIdr) || 0,
  petugas: w.actorName || "Julian Firmansyah",
});
