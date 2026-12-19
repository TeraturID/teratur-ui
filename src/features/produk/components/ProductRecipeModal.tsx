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
          <Coffee className="w-5 h-5 text-[#84C163]" />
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
          <div className="grid grid-cols-3 gap-3 p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 text-xs">
            <div>
              <span className="text-slate-400 block font-medium">SKU Menu:</span>
              <span className="font-mono font-bold text-slate-800">{selectedProductForRecipe.sku}</span>
            </div>
            <div>
              <span className="text-slate-400 block font-medium">Harga Jual Menu:</span>
              <span className="font-bold text-[#84C163]">
                {formatRupiah(selectedProductForRecipe.hargaJual)}
              </span>
            </div>
            <div>
              <span className="text-slate-400 block font-medium">Margin Bersih:</span>
              <span className="font-bold text-[#337DBC]">
                {selectedProductForRecipe.marginPersen}% (Laba:{" "}
                {formatRupiah(selectedProductForRecipe.hargaJual - selectedProductForRecipe.hppEstimasi)})
              </span>
            </div>
          </div>

          {/* Recipe table */}
          <div className="border border-slate-200/80 rounded-xl overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-slate-600 font-bold border-b border-slate-200">
                <tr>
                  <th className="px-4 py-2.5">Bahan Baku / Komponen</th>
                  <th className="px-4 py-2.5 text-center">Pemakaian</th>
                  <th className="px-4 py-2.5 text-right">Estimasi Biaya</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {selectedProductForRecipe.resep.map((r, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/60">
                    <td className="px-4 py-2.5 font-medium text-slate-800">{r.namaBahan}</td>
                    <td className="px-4 py-2.5 text-center text-slate-600 font-mono">
                      {r.qty} {r.satuan}
                    </td>
                    <td className="px-4 py-2.5 text-right font-semibold text-slate-800">
                      {formatRupiah(r.biayaSubtotal)}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-slate-50 font-bold text-slate-800 border-t border-slate-200">
                <tr>
                  <td colSpan={2} className="px-4 py-2.5 text-right">
                    Total HPP per Porsi:
                  </td>
                  <td className="px-4 py-2.5 text-right text-emerald-700">
                    {formatRupiah(selectedProductForRecipe.hppEstimasi)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="text-right">
            <button
              onClick={onCancel}
              className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
};
