import React from "react";
import { X } from "lucide-react";
import { rupiah } from "@/features/pengeluaran/data/constants";
import { PengeluaranRow } from "@/features/pengeluaran/components/PengeluaranRow";
import type { PengeluaranItem } from "@/features/pengeluaran/types";

interface PengeluaranTableProps {
  filtered: PengeluaranItem[];
  isLoading?: boolean;
  onPreview: (item: PengeluaranItem) => void;
  onEdit: (item: PengeluaranItem) => void;
  onDelete: (id: string) => void;
}

export const PengeluaranTable: React.FC<PengeluaranTableProps> = ({
  filtered,
  isLoading = false,
  onPreview,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="bg-white rounded-xl border border-[#E2E2E2] shadow-sm overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-[#F6F6F6] border-b border-[#E2E2E2] text-[11px] font-bold text-[#525252] uppercase tracking-wider">
          <tr>
            <th className="px-4 py-3">Tanggal</th>
            <th className="px-4 py-3">Barang / Biaya</th>
            <th className="px-4 py-3">Kategori</th>
            <th className="px-4 py-3 text-center">Metode Input</th>
            <th className="px-4 py-3 text-right">Qty</th>
            <th className="px-4 py-3 text-right">Harga Satuan</th>
            <th className="px-4 py-3 text-right">Total</th>
            <th className="px-4 py-3">Pemasok</th>
            <th className="px-4 py-3 text-center">Bayar</th>
            <th className="px-4 py-3 text-center">Status</th>
            <th className="px-4 py-3 text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F6F6F6]">
          {isLoading ? (
            <tr>
              <td colSpan={11} className="px-4 py-12 text-center text-xs text-[#525252]">
                Memuat catatan pengeluaran...
              </td>
            </tr>
          ) : filtered.length > 0 ? (
            filtered.map((item) => (
              <PengeluaranRow
                key={item.id}
                item={item}
                onPreview={onPreview}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))
          ) : (
            <tr>
              <td colSpan={11} className="px-4 py-12 text-center">
                <div className="flex flex-col items-center gap-2 text-[#525252]">
                  <X className="w-10 h-10 opacity-30" />
                  <p className="font-semibold text-sm">
                    Tidak ada catatan pengeluaran.
                  </p>
                  <p className="text-xs">
                    Coba ubah filter atau catat transaksi baru.
                  </p>
                </div>
              </td>
            </tr>
          )}
        </tbody>
        {filtered.length > 0 && (
          <tfoot className="bg-[#F6F6F6] border-t-2 border-[#E2E2E2]">
            <tr>
              <td
                colSpan={6}
                className="px-4 py-3 text-xs font-bold text-[#525252]"
              >
                SUBTOTAL ({filtered.length} transaksi)
              </td>
              <td className="px-4 py-3 text-right font-black text-[#DC2626] text-sm">
                {rupiah(filtered.reduce((s, d) => s + d.totalHarga, 0))}
              </td>
              <td colSpan={4} />
            </tr>
          </tfoot>
        )}
      </table>
    </div>
  );
};
