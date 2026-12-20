import React from "react";
import { Coffee } from "lucide-react";
import { Modal } from "antd";
import type { MockProductItem } from "@/features/produk/types";
import { formatRupiah } from "@/features/produk/utils/produkUtils";

interface ProductRecipeModalProps {
  open: boolean;
  product: MockProductItem | null;
  onCancel: () => void;
}

export const ProductRecipeModal: React.FC<ProductRecipeModalProps> = ({
  open,
  product: selectedProductForRecipe,
  onCancel,
}) => {
  return (
    <Modal
      title={
        <div className="flex items-center gap-2">
          <Coffee className="w-5 h-5 text-[#1D7F0E]" />
          <span>Rincian Kartu Resep & HPP: {selectedProductForRecipe?.nama}</span>
        </div>
      }
      open={open}
      onCancel={onCancel}
      footer={null}
      width={680}
    >
      {selectedProductForRecipe && (
        <div className="space-y-4 pt-2">
          {/* Header info */}
          <div className="grid grid-cols-3 gap-3 p-3.5 bg-[#F6F6F6] rounded-xl border border-[#E2E2E2]/80 text-xs">
            <div>
              <span className="text-[#525252] block font-medium">SKU Menu:</span>
              <span className="font-mono font-bold text-[#0A0A0A]">{selectedProductForRecipe.sku}</span>
            </div>
            <div>
              <span className="text-[#525252] block font-medium">Harga Jual Menu:</span>
              <span className="font-bold text-[#1D7F0E]">
                {formatRupiah(selectedProductForRecipe.hargaJual)}
              </span>
            </div>
            <div>
              <span className="text-[#525252] block font-medium">Margin Bersih:</span>
              <span className="font-bold text-[#0066FF]">
                {selectedProductForRecipe.marginPersen}% (Laba:{" "}
                {formatRupiah(selectedProductForRecipe.hargaJual - selectedProductForRecipe.hppEstimasi)})
              </span>
            </div>
          </div>

          {/* Recipe table */}
          <div className="border border-[#E2E2E2]/80 rounded-xl overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F6F6F6] text-[#525252] font-bold border-b border-[#E2E2E2]">
                <tr>
                  <th className="px-4 py-2.5">Bahan Baku / Komponen</th>
                  <th className="px-4 py-2.5 text-center">Pemakaian</th>
                  <th className="px-4 py-2.5 text-right">Estimasi Biaya</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E2E2]">
                {selectedProductForRecipe.resep.map((r, idx) => (
                  <tr key={idx} className="hover:bg-[#F6F6F6]/60">
                    <td className="px-4 py-2.5 font-medium text-[#0A0A0A]">{r.namaBahan}</td>
                    <td className="px-4 py-2.5 text-center text-[#525252] font-mono">
                      {r.qty} {r.satuan}
                    </td>
                    <td className="px-4 py-2.5 text-right font-semibold text-[#0A0A0A]">
                      {formatRupiah(r.biayaSubtotal)}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-[#F6F6F6] font-bold text-[#0A0A0A] border-t border-[#E2E2E2]">
                <tr>
                  <td colSpan={2} className="px-4 py-2.5 text-right">
                    Total HPP per Porsi:
                  </td>
                  <td className="px-4 py-2.5 text-right text-[#1D7F0E]">
                    {formatRupiah(selectedProductForRecipe.hppEstimasi)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="text-right">
            <button
              onClick={onCancel}
              className="px-4 py-2 text-xs font-bold text-[#525252] hover:bg-[#F6F6F6] rounded-xl transition"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
};
