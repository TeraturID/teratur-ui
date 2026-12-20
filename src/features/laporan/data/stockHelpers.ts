import type { StockItem, StockTab } from "../types";

export const isNeedReorder = (item: StockItem) =>
  item.ropTersedia && item.stokAkhir <= item.reorderPoint;

export const summarizeStockItems = (items: StockItem[]) => {
  const totalBarang = items.length;
  const totalNilaiStok = items.reduce((acc, curr) => acc + curr.totalNilai, 0);
  const stokKritisCount = items.filter(
    (i) => i.statusStok === "Kritis" || i.statusStok === "Menipis",
  ).length;
  const barangPerluReorder = items.filter(isNeedReorder).length;

  return { totalBarang, totalNilaiStok, stokKritisCount, barangPerluReorder };
};

export const filterStockItems = (
  items: StockItem[],
  search: string,
  selectedKategori: string,
  selectedStatus: string,
  activeTab: StockTab,
) =>
  items.filter((item) => {
    const matchSearch =
      item.namaBarang.toLowerCase().includes(search.toLowerCase()) ||
      item.kodeBarang.toLowerCase().includes(search.toLowerCase()) ||
      item.supplier.toLowerCase().includes(search.toLowerCase());
    const matchKategori =
      selectedKategori === "All" || item.kategori === selectedKategori;
    const matchStatus =
      selectedStatus === "All" || item.statusStok === selectedStatus;
    const matchTab =
      activeTab === "semua"
        ? true
        : activeTab === "reorder"
          ? isNeedReorder(item)
          : true;
    return matchSearch && matchKategori && matchStatus && matchTab;
  });

export const getReorderItems = (items: StockItem[]) =>
  items.filter(isNeedReorder).sort((a, b) => {
    const aDays = a.estimasiHabisHari ?? Number.POSITIVE_INFINITY;
    const bDays = b.estimasiHabisHari ?? Number.POSITIVE_INFINITY;
    return aDays - bDays;
  });

export const buildStockCsv = (items: StockItem[]): string => {
  const headers = [
    "Kode",
    "Nama Barang",
    "Kategori",
    "Satuan",
    "Stok Awal",
    "Masuk",
    "Keluar",
    "Stok Akhir",
    "Stok Min",
    "Biaya per Satuan",
    "Total Nilai",
    "Status Stok",
    "Lead Time (hari)",
    "Pemakaian Harian",
    "ROP",
    "Saran Reorder",
    "Supplier",
    "Estimasi Habis (hari)",
  ];
  const escape = (value: string | number | null) => {
    const text = value === null ? "-" : String(value);
    return `"${text.replace(/"/g, '""')}"`;
  };
  const rows = items.map((i) =>
    [
      i.kodeBarang,
      i.namaBarang,
      i.kategori,
      i.satuan,
      i.stokAwal,
      i.masuk,
      i.keluar,
      i.stokAkhir,
      i.stokMin,
      i.biayaPerSatuan,
      i.totalNilai,
      i.statusStok,
      i.leadTimeHari,
      i.pemakaianHarian,
      i.ropTersedia ? i.reorderPoint : "-",
      i.reorderRekomendasi,
      i.supplier,
      i.estimasiHabisHari,
    ]
      .map(escape)
      .join(","),
  );
  return "\ufeff" + [headers.map(escape).join(","), ...rows].join("\n");
};
