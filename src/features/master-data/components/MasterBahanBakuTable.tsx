import React from "react";
import { Edit, Tag, Trash2 } from "lucide-react";
import type { BahanBakuItem } from "@/features/master-data/types";

interface MasterBahanBakuTableProps {
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
  filteredData: BahanBakuItem[];
  rupiah: (val: number) => string;
  onEdit: (item: BahanBakuItem) => void;
  onDelete: (id: string) => void;
}

export const MasterBahanBakuTable: React.FC<MasterBahanBakuTableProps> = ({
  isLoading,
  isError,
  onRetry,
  filteredData,
  rupiah,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="overflow-x-auto bg-white rounded-xl border border-[#E2E2E2] shadow-sm">
      <table className="w-full text-left text-sm text-[#0A0A0A]">
        <thead className="bg-[#F6F6F6] border-b border-[#E2E2E2] text-xs font-semibold text-[#525252] uppercase">
          <tr>
            <th className="px-5 py-3.5">SKU / Kode</th>
            <th className="px-5 py-3.5">Nama Bahan</th>
            <th className="px-5 py-3.5">Kategori</th>
            <th className="px-5 py-3.5">Satuan</th>
            <th className="px-5 py-3.5">Harga Beli / Satuan</th>
            <th className="px-5 py-3.5">Pemasok Utama</th>
            <th className="px-5 py-3.5 text-center">Status</th>
            <th className="px-5 py-3.5 text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E2E2E2]">
          {isError ? (
            <tr>
              <td colSpan={8} className="px-5 py-8 text-center text-[#525252]">
                Gagal memuat data bahan baku.{" "}
                <button
                  onClick={onRetry}
                  className="text-[#0066FF] font-bold hover:underline cursor-pointer"
                >
                  Coba lagi
                </button>
              </td>
            </tr>
          ) : isLoading ? (
            <tr>
              <td colSpan={8} className="px-5 py-8 text-center text-[#525252]">
                Memuat data bahan baku dari server...
              </td>
            </tr>
          ) : filteredData.length > 0 ? (
            filteredData.map((item) => (
              <tr key={item.id} className="hover:bg-[#F6F6F6]/80 transition">
                <td className="px-5 py-4 font-mono font-medium text-[#0066FF]">
                  {item.sku}
                </td>
                <td className="px-5 py-4 font-semibold text-[#0A0A0A]">
                  {item.nama}
                </td>
                <td className="px-5 py-4">
                  <span className="inline-flex items-center gap-1 bg-[#F6F6F6] text-[#525252] text-xs font-medium px-2.5 py-1 rounded-md">
                    <Tag className="w-3 h-3 text-[#525252]" /> {item.kategori}
                  </span>
                </td>
                <td className="px-5 py-4 font-medium text-[#525252]">
                  {item.satuan}
                </td>
                <td className="px-5 py-4 font-semibold text-[#1D7F0E]">
                  {rupiah(item.hargaBeli)}
                </td>
                <td className="px-5 py-4 text-[#525252]">{item.pemasok}</td>
                <td className="px-5 py-4 text-center">
                  {item.status === "Aktif" && (
                    <span className="bg-[#ECFAE9] text-[#1D7F0E] text-xs font-bold px-2.5 py-1 rounded-full">
                      Aktif
                    </span>
                  )}
                  {item.status === "Hampir Habis" && (
                    <span className="bg-[#FEF3C7] text-[#D97706] text-xs font-bold px-2.5 py-1 rounded-full">
                      Hampir Habis
                    </span>
                  )}
                  {item.status === "Habis" && (
                    <span className="bg-[#FEE2E2] text-[#DC2626] text-xs font-bold px-2.5 py-1 rounded-full">
                      Habis
                    </span>
                  )}
                </td>
                <td className="px-5 py-4 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() => onEdit(item)}
                      className="p-1.5 hover:bg-[#F6F6F6] text-[#0066FF] rounded-lg transition cursor-pointer"
                      title="Edit Bahan Baku"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDelete(item.id)}
                      className="p-1.5 hover:bg-[#FEE2E2] text-[#DC2626] rounded-lg transition cursor-pointer"
                      title="Hapus"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={8}
                className="px-5 py-8 text-center text-[#525252]"
              >
                Tidak ada data bahan baku yang ditemukan.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
