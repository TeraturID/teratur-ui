import React from "react";
import type { WarehouseItem } from "@/features/master-data/types";
import { WarehouseCard } from "@/features/master-data/components/WarehouseCard";

interface WarehousesGridProps {
  filteredWarehouses: WarehouseItem[];
  isLoading: boolean;
  isError: boolean;
  errorMessage: string | null;
  onRetry: () => void;
  onEdit: (warehouse: WarehouseItem) => void;
}

export const WarehousesGrid: React.FC<WarehousesGridProps> = ({
  filteredWarehouses,
  isLoading,
  isError,
  errorMessage,
  onRetry,
  onEdit,
}) => {
  if (isError) {
    return (
      <div className="bg-white p-6 rounded-2xl border border-[#E2E2E2]/80 shadow-xs text-center space-y-2">
        <p className="text-sm font-semibold text-rose-700">
          {errorMessage || "Gagal memuat data gudang."}
        </p>
        <button
          onClick={onRetry}
          className="px-3 py-1.5 rounded-lg bg-[#0066FF] text-white text-xs font-bold cursor-pointer"
        >
          Coba Lagi
        </button>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="bg-white p-6 rounded-2xl border border-[#E2E2E2]/80 shadow-xs text-center text-sm text-[#525252]">
        Memuat data gudang...
      </div>
    );
  }

  if (filteredWarehouses.length === 0) {
    return (
      <div className="bg-white p-6 rounded-2xl border border-[#E2E2E2]/80 shadow-xs text-center text-sm text-[#525252]">
        Belum ada data gudang yang cocok.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {filteredWarehouses.map((w) => (
        <WarehouseCard key={w.id} warehouse={w} onEdit={onEdit} />
      ))}
    </div>
  );
};
