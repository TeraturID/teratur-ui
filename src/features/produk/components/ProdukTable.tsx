import React from "react";
import { Package } from "lucide-react";
import type { MockProductItem } from "@/features/produk/types";
import { ProdukTableRow } from "@/features/produk/components/ProdukTableRow";

interface ProdukTableProps {
  isLoading: boolean;
  filteredProducts: MockProductItem[];
  rupiah: (n: number) => string;
  onOpenRecipe: (product: MockProductItem) => void;
  onOpenEdit: (product: MockProductItem) => void;
  onDelete: (id: string, nama: string) => void;
  onSwitchToCreate: () => void;
}

export const ProdukTable: React.FC<ProdukTableProps> = ({
  isLoading,
  filteredProducts,
  rupiah,
  onOpenRecipe,
  onOpenEdit,
  onDelete,
  onSwitchToCreate,
}) => {
  return (
    <div className="bg-white rounded-2xl border border-[#E2E2E2]/80 shadow-xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-[#525252]">
          <thead className="bg-[#F6F6F6] border-b border-[#E2E2E2]/80 text-xs font-bold text-[#525252] uppercase tracking-wider">
            <tr>
              <th className="px-5 py-3.5">Menu / Resep</th>
              <th className="px-5 py-3.5">Kategori & Jenis</th>
              <th className="px-5 py-3.5 text-right">Harga Jual</th>
              <th className="px-5 py-3.5 text-right">Estimasi HPP</th>
              <th className="px-5 py-3.5 text-center">Margin Laba</th>
              <th className="px-5 py-3.5 text-center">Status</th>
              <th className="px-5 py-3.5 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E2E2]">
            {isLoading ? (
              <tr>
                <td colSpan={7} className="px-5 py-10 text-center text-[#525252]">
                  Memuat daftar produk menu dari server...
                </td>
              </tr>
            ) : filteredProducts.length > 0 ? (
              filteredProducts.map((p) => (
                <ProdukTableRow
                  key={p.id}
                  product={p}
                  rupiah={rupiah}
                  onOpenRecipe={onOpenRecipe}
                  onOpenEdit={onOpenEdit}
                  onDelete={onDelete}
                />
              ))
            ) : (
              <tr>
                <td colSpan={7} className="px-5 py-12 text-center">
                  <div className="max-w-xs mx-auto text-[#525252] space-y-2">
                    <Package className="w-10 h-10 mx-auto text-[#A3A3A3]" />
                    <p className="text-sm font-medium">Tidak ada menu yang sesuai kriteria pencarian.</p>
                    <button
                      onClick={onSwitchToCreate}
                      className="text-xs text-[#1D7F0E] font-bold hover:underline"
                    >
                      + Tambah menu baru sekarang
                    </button>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
