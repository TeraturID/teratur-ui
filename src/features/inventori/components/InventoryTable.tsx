import React from "react";
import { Edit, History } from "lucide-react";
import type { InventoryItem } from "@/features/inventori/types";

interface InventoryTableProps {
  items: InventoryItem[];
  isLoading: boolean;
  onAdjust: (item: InventoryItem) => void;
  onHistory: (item: InventoryItem) => void;
}

export const InventoryTable: React.FC<InventoryTableProps> = ({
  items,
  isLoading,
  onAdjust,
  onHistory,
}) => {
  return (
    <div className="overflow-x-auto bg-white rounded-xl border border-[#E9EDF3] shadow-sm">
      <table className="w-full text-left text-sm text-[#334155]">
        <thead className="bg-[#F8FAFC] border-b border-[#E9EDF3] text-xs font-semibold text-[#64748B] uppercase">
          <tr>
            <th className="px-5 py-3.5">SKU / Kode</th>
            <th className="px-5 py-3.5">Nama Barang</th>
            <th className="px-5 py-3.5">Tipe</th>
            <th className="px-5 py-3.5">Lokasi Gudang</th>
            <th className="px-5 py-3.5 text-right">Stok Fisik</th>
            <th className="px-5 py-3.5 text-right">Batas Min.</th>
            <th className="px-5 py-3.5 text-center">Status Stok</th>
            <th className="px-5 py-3.5 text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E9EDF3]">
          {isLoading ? (
            <tr>
              <td colSpan={8} className="px-5 py-8 text-center text-[#94A3B8]">
                Memuat data stok inventaris dari server...
              </td>
            </tr>
          ) : items.length > 0 ? (
            items.map((item) => (
              <tr key={item.id} className="hover:bg-[#F8FAFC]/80 transition">
                <td className="px-5 py-4 font-mono font-medium text-[#337DBC]">
                  {item.sku}
                </td>
                <td className="px-5 py-4 font-semibold text-[#1E293B]">
                  {item.namaBarang}
                </td>
                <td className="px-5 py-4 text-xs">
                  <span
                    className={`px-2.5 py-1 rounded-md font-medium ${
                      item.tipe === "Bahan Baku"
                        ? "bg-[#F0FDF4] text-[#166534]"
                        : "bg-[#EFF6FF] text-[#1E40AF]"
                    }`}
                  >
                    {item.tipe}
                  </span>
                </td>
                <td className="px-5 py-4 text-[#64748B] text-xs font-medium">
                  {item.lokasiGudang}
                </td>
                <td className="px-5 py-4 text-right font-bold text-[#1E293B]">
                  {item.stokFisik.toLocaleString("id-ID")}{" "}
                  <span className="text-xs font-normal text-[#64748B]">
                    {item.satuan}
                  </span>
                </td>
                <td className="px-5 py-4 text-right font-medium text-[#64748B]">
                  {item.stokMinimum.toLocaleString("id-ID")}{" "}
                  <span className="text-xs font-normal text-[#94A3B8]">
                    {item.satuan}
                  </span>
                </td>
                <td className="px-5 py-4 text-center">
                  {item.statusStok === "Aman" && (
                    <span className="bg-[#E8F5E9] text-[#2E7D32] text-xs font-bold px-2.5 py-1 rounded-full">
                      Aman
                    </span>
                  )}
                  {item.statusStok === "Menipis" && (
                    <span className="bg-[#FEF3C7] text-[#D97706] text-xs font-bold px-2.5 py-1 rounded-full">
                      Menipis
                    </span>
                  )}
                  {item.statusStok === "Kritis / Habis" && (
                    <span className="bg-[#FEE2E2] text-[#DC2626] text-xs font-bold px-2.5 py-1 rounded-full">
                      Kritis / Habis
                    </span>
                  )}
                </td>
                <td className="px-5 py-4 text-center">
                  <div className="flex items-center justify-center gap-1">
                    <button
                      onClick={() => onAdjust(item)}
                      className="p-1.5 hover:bg-[#F1F5F9] text-[#337DBC] rounded-lg transition cursor-pointer"
                      title="Penyesuaian Stok"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onHistory(item)}
                      className="p-1.5 hover:bg-[#F1F5F9] text-[#64748B] hover:text-[#84C163] rounded-lg transition cursor-pointer"
                      title="Riwayat Mutasi Stok"
                    >
                      <History className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={8} className="px-5 py-8 text-center text-[#94A3B8]">
                Tidak ada data persediaan barang yang ditemukan.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
