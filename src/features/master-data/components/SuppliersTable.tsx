import React from "react";
import type { SupplierItem } from "@/features/master-data/types";
import { SupplierTableRow } from "@/features/master-data/components/SupplierTableRow";

interface SuppliersTableProps {
  isLoadingSuppliers: boolean;
  filteredSuppliers: SupplierItem[];
  onEdit: (supplier: SupplierItem) => void;
  onDelete: (id: string, name: string) => void;
}

export const SuppliersTable: React.FC<SuppliersTableProps> = ({
  isLoadingSuppliers,
  filteredSuppliers,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-700">
          <thead className="bg-slate-50 border-b border-slate-200/80 text-xs font-bold text-slate-500 uppercase tracking-wider">
            <tr>
              <th className="px-5 py-3.5">Nama Vendor / Supplier</th>
              <th className="px-5 py-3.5">PIC & Kontak</th>
              <th className="px-5 py-3.5">Kategori Pasokan</th>
              <th className="px-5 py-3.5 text-center">Lead Time</th>
              <th className="px-5 py-3.5">Term of Payment</th>
              <th className="px-5 py-3.5 text-center">Status</th>
              <th className="px-5 py-3.5 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {isLoadingSuppliers ? (
              <tr>
                <td colSpan={7} className="px-5 py-8 text-center text-slate-400">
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
                <td colSpan={7} className="px-5 py-12 text-center text-slate-400">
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
