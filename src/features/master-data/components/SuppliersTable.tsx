import React from "react";
import type { SupplierItem } from "@/features/master-data/types";
import { SupplierTableRow } from "@/features/master-data/components/SupplierTableRow";

interface SuppliersTableProps {
  isLoadingSuppliers: boolean;
  isError: boolean;
  errorMessage: string | null;
  onRetry: () => void;
  filteredSuppliers: SupplierItem[];
  onEdit: (supplier: SupplierItem) => void;
  onDelete: (id: string, name: string) => void;
}

export const SuppliersTable: React.FC<SuppliersTableProps> = ({
  isLoadingSuppliers,
  isError,
  errorMessage,
  onRetry,
  filteredSuppliers,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="bg-white rounded-2xl border border-[#E2E2E2]/80 shadow-xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-[#525252]">
          <thead className="bg-[#F6F6F6] border-b border-[#E2E2E2]/80 text-xs font-bold text-[#525252] uppercase tracking-wider">
            <tr>
              <th className="px-5 py-3.5">Nama Vendor / Supplier</th>
              <th className="px-5 py-3.5">Telepon / WhatsApp</th>
              <th className="px-5 py-3.5">Email</th>
              <th className="px-5 py-3.5 text-center">Status</th>
              <th className="px-5 py-3.5 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E2E2]">
            {isError ? (
              <tr>
                <td colSpan={5} className="px-5 py-8 text-center">
                  <p className="text-rose-700 font-semibold">
                    {errorMessage || "Gagal memuat data supplier."}
                  </p>
                  <button
                    onClick={onRetry}
                    className="mt-2 px-3 py-1.5 rounded-lg bg-[#0066FF] text-white text-xs font-bold cursor-pointer"
                  >
                    Coba Lagi
                  </button>
                </td>
              </tr>
            ) : isLoadingSuppliers ? (
              <tr>
                <td colSpan={5} className="px-5 py-8 text-center text-[#525252]">
                  Memuat daftar supplier dari server...
                </td>
              </tr>
            ) : filteredSuppliers.length > 0 ? (
              filteredSuppliers.map((s) => (
                <SupplierTableRow
                  key={s.id}
                  supplier={s}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-5 py-12 text-center text-[#525252]">
                  Tidak ada mitra supplier yang sesuai kriteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
