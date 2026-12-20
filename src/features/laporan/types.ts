export interface TransactionDetailItem {
  namaItem: string;
  hargaSatuan: number;
  jumlah: number;
  totalHarga: number;
}

export interface TransactionRecord {
  id: string;
  noNota: string;
  waktu: string;
  kasir: string;
  tipePesanan: "Dine In" | "Takeaway" | "Delivery / Online" | "Lainnya";
  metodePembayaran:
    | "QRIS"
    | "Tunai"
    | "Kartu Debit"
    | "Transfer Bank"
    | "Lainnya";
  subtotal: number;
  diskon: number;
  pajak: number;
  totalBayar: number;
  statusPembayaran: "Lunas" | "Pending" | "Dibatalkan";
  items: TransactionDetailItem[];
}

export interface StockItem {
  id: string;
  kodeBarang: string;
  namaBarang: string;
  kategori: string;
  stokAwal: number;
  masuk: number;
  keluar: number;
  stokAkhir: number;
  satuan: string;
  stokMin: number;
  biayaPerSatuan: number;
  totalNilai: number;
  statusStok: "Aman" | "Menipis" | "Kritis" | "Overstock";
  leadTimeHari: number;
  pemakaianHarian: number;
  reorderPoint: number;
  ropTersedia: boolean;
  reorderRekomendasi: number;
  supplier: string;
  estimasiHabisHari: number | null;
}

export type StockTab = "semua" | "reorder" | "mutasi";
