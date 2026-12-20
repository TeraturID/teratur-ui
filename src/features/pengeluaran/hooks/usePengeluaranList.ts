import { useMemo, useState } from "react";
import { message } from "antd";
import {
  useExpenses,
  type ExpenseQueryParams,
} from "@/features/pengeluaran/hooks/useExpenses";
import { CATEGORY_TO_API, mapExpenseToItem } from "@/features/pengeluaran/utils/mappers";
import { getApiErrorMessage } from "@/shared/lib/apiResponse";
import type { PengeluaranItem } from "@/features/pengeluaran/types";

export const usePengeluaranList = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterKategori, setFilterKategori] = useState("All");
  const [filterTanggal, setFilterTanggal] = useState("hari-ini");

  const params = useMemo<ExpenseQueryParams>(() => {
    const datePreset =
      filterTanggal === "hari-ini"
        ? "today"
        : filterTanggal === "kemarin"
          ? "yesterday"
          : undefined;
    return {
      search: searchQuery.trim() || undefined,
      category:
        filterKategori === "All"
          ? undefined
          : CATEGORY_TO_API[filterKategori],
      datePreset,
      page: 1,
      limit: 100,
    };
  }, [searchQuery, filterKategori, filterTanggal]);

  const {
    expenses,
    summary,
    isLoading,
    isError,
    error,
    refetch,
    createExpense,
    updateExpense,
    deleteExpense,
  } = useExpenses(params);

  const data: PengeluaranItem[] = useMemo(
    () => expenses.map(mapExpenseToItem),
    [expenses],
  );

  const filtered = data;
  const totalHariIni = summary?.todayTotalIdr ?? 0;
  const totalKemarin = summary?.yesterdayTotalIdr ?? 0;
  const totalBelumBayar = summary?.unpaidTotalIdr ?? 0;
  const trxHariIni = summary?.todayCount ?? 0;

  const handleDelete = async (id: string) => {
    try {
      await deleteExpense(id);
      message.info("Catatan pengeluaran dihapus.");
    } catch (err) {
      message.error(getApiErrorMessage(err, "Gagal menghapus pengeluaran."));
    }
  };

  return {
    data,
    displayData: data,
    isLoading,
    isError,
    errorMessage: isError
      ? getApiErrorMessage(error, "Gagal memuat catatan pengeluaran.")
      : null,
    onRetry: () => refetch(),
    createExpense,
    updateExpense,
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
