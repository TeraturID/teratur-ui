import { useMemo, useState } from "react";
import { message } from "antd";
import { useExpenses } from "@/features/pengeluaran/hooks/useExpenses";
import { initialData } from "@/features/pengeluaran/data/initialData";
import { today, yesterday } from "@/features/pengeluaran/data/constants";
import { mapExpenseToItem } from "@/features/pengeluaran/utils/mappers";
import type { PengeluaranItem } from "@/features/pengeluaran/types";

export const usePengeluaranList = () => {
  const { expenses, isLoading, createExpense, deleteExpense } = useExpenses();

  const data: PengeluaranItem[] = useMemo(
    () => expenses.map(mapExpenseToItem),
    [expenses],
  );

  const displayData = isLoading || data.length === 0 ? initialData : data;
  const [searchQuery, setSearchQuery] = useState("");
  const [filterKategori, setFilterKategori] = useState("All");
  const [filterTanggal, setFilterTanggal] = useState("hari-ini");

  const filtered = displayData.filter((item) => {
    const matchSearch =
      item.namaBarang.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.pemasok.toLowerCase().includes(searchQuery.toLowerCase());
    const matchKategori =
      filterKategori === "All" || item.kategori === filterKategori;
    let matchTanggal = true;
    if (filterTanggal === "hari-ini") matchTanggal = item.tanggal === today;
    else if (filterTanggal === "kemarin")
      matchTanggal = item.tanggal === yesterday;
    return matchSearch && matchKategori && matchTanggal;
  });

  const totalHariIni = displayData
    .filter((d) => d.tanggal === today)
    .reduce((s, d) => s + d.totalHarga, 0);
  const totalKemarin = displayData
    .filter((d) => d.tanggal === yesterday)
    .reduce((s, d) => s + d.totalHarga, 0);
  const totalBelumBayar = displayData
    .filter((d) => d.statusBayar === "Belum Bayar")
    .reduce((s, d) => s + d.totalHarga, 0);
  const trxHariIni = displayData.filter((d) => d.tanggal === today).length;

  const handleDelete = async (id: string) => {
    try {
      await deleteExpense(id);
      message.info("Catatan pengeluaran dihapus.");
    } catch {
      message.error("Gagal menghapus pengeluaran.");
    }
  };

  return {
    data,
    displayData,
    createExpense,
    searchQuery,
    setSearchQuery,
    filterKategori,
    setFilterKategori,
    filterTanggal,
    setFilterTanggal,
    filtered,
    totalHariIni,
    totalKemarin,
    totalBelumBayar,
    trxHariIni,
    handleDelete,
  };
};

export type PengeluaranListState = ReturnType<typeof usePengeluaranList>;
