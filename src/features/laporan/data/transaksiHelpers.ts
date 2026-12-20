import type { TransactionRecord } from "../types";

export const summarizeTransactions = (transactions: TransactionRecord[]) => {
  const totalOmset = transactions.reduce(
    (acc, curr) => acc + curr.totalBayar,
    0,
  );
  const totalTransaksi = transactions.length;
  const rataRataOmset =
    totalTransaksi > 0 ? Math.round(totalOmset / totalTransaksi) : 0;
  const totalDiskon = transactions.reduce((acc, curr) => acc + curr.diskon, 0);
  const lunasCount = transactions.filter(
    (tx) => tx.statusPembayaran === "Lunas",
  ).length;

  return { totalOmset, totalTransaksi, rataRataOmset, totalDiskon, lunasCount };
};

export const filterTransactions = (
  transactions: TransactionRecord[],
  search: string,
  selectedMetode: string,
  selectedTipe: string,
) =>
  transactions.filter((tx) => {
    const matchSearch =
      tx.noNota.toLowerCase().includes(search.toLowerCase()) ||
      tx.kasir.toLowerCase().includes(search.toLowerCase()) ||
      tx.items.some((item) =>
        item.namaItem.toLowerCase().includes(search.toLowerCase()),
      );
    const matchMetode =
      selectedMetode === "All" || tx.metodePembayaran === selectedMetode;
    const matchTipe = selectedTipe === "All" || tx.tipePesanan === selectedTipe;
    return matchSearch && matchMetode && matchTipe;
  });
