import type { StockItem, StockTab } from "../types";

export const summarizeStockItems = (items: StockItem[]) => {
  const totalBarang = items.length;
  const totalNilaiStok = items.reduce((acc, curr) => acc + curr.totalNilai, 0);
  const stokKritisCount = items.filter(
    (i) => i.statusStok === "Kritis" || i.statusStok === "Menipis",
  ).length;
  const barangPerluReorder = items.filter(
    (i) => i.stokAkhir <= i.reorderPoint,
  ).length;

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
          ? item.stokAkhir <= item.reorderPoint
          : true;
    return matchSearch && matchKategori && matchStatus && matchTab;
  });
