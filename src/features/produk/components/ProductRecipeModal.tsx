import React from "react";
import { Coffee } from "lucide-react";
import { Alert, Modal, Spin } from "antd";
import { useIngredients } from "@/features/core/hooks/useIngredients";
import { useProduct, useProducts } from "@/features/produk/hooks/useProducts";
import type { ProductItem } from "@/features/produk/types";
import { formatRupiah } from "@/features/produk/utils/produkUtils";

interface ProductRecipeModalProps {
  open: boolean;
  product: ProductItem | null;
  onCancel: () => void;
}

export const ProductRecipeModal: React.FC<ProductRecipeModalProps> = ({
  open,
  product,
  onCancel,
}) => {
  const { data: detail, isLoading, isError } = useProduct(product?.id);
  const { ingredients } = useIngredients();
  const { products } = useProducts();

  const resolveComponent = (componentType: string, componentId: string) => {
    if (componentType === "ingredient") {
      const ing = ingredients.find((item) => item.id === componentId);
      return { name: ing?.name || componentId, uom: ing?.uom || "" };
    }
    const prod = products.find((item) => item.id === componentId);
    return { name: prod?.name || componentId, uom: "porsi" };
  };

  return (
    <Modal
      title={
        <div className="flex items-center gap-2">
          <Coffee className="w-5 h-5 text-[#1D7F0E]" />
          <span>Rincian Kartu Resep & HPP: {product?.nama}</span>
        </div>
      }
      open={open}
      onCancel={onCancel}
      footer={null}
      width={680}
      destroyOnClose
    >
      <div className="space-y-4 pt-2">
        {isLoading && (
          <div className="py-10 text-center">
            <Spin />
            <p className="text-xs text-[#525252] mt-2">
              Memuat resep dan perhitungan HPP dari server...
            </p>
          </div>
        )}

        {isError && (
          <Alert
            type="error"
            showIcon
            message="Gagal memuat detail produk dari server."
          />
        )}

        {detail && (
          <>
            <div className="grid grid-cols-3 gap-3 p-3.5 bg-[#F6F6F6] rounded-xl border border-[#E2E2E2]/80 text-xs">
              <div>
                <span className="text-[#525252] block font-medium">
                  SKU Menu:
                </span>
                <span className="font-mono font-bold text-[#0A0A0A]">
                  {detail.sku}
                </span>
              </div>
              <div>
                <span className="text-[#525252] block font-medium">
                  Harga Jual Menu:
                </span>
                <span className="font-bold text-[#1D7F0E]">
                  {formatRupiah(detail.sellingPriceIdr)}
                </span>
              </div>
              <div>
                <span className="text-[#525252] block font-medium">
                  Margin Bersih:
                </span>
                <span className="font-bold text-[#0066FF]">
                  {detail.hpp.marginPct}% (Laba:{" "}
                  {formatRupiah(detail.hpp.marginIdr)})
                </span>
              </div>
            </div>

            {detail.hpp.recipeDetails.length === 0 ? (
              <div className="py-8 text-center text-xs text-[#525252] border border-dashed border-[#E2E2E2] rounded-xl">
                Produk ini belum memiliki komposisi resep.
              </div>
            ) : (
              <div className="border border-[#E2E2E2]/80 rounded-xl overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F6F6F6] text-[#525252] font-bold border-b border-[#E2E2E2]">
                    <tr>
                      <th className="px-4 py-2.5">Bahan Baku / Komponen</th>
                      <th className="px-4 py-2.5 text-center">Pemakaian</th>
                      <th className="px-4 py-2.5 text-right">
                        Estimasi Biaya
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E2E2]">
                    {detail.hpp.recipeDetails.map((r, idx) => {
                      const comp = resolveComponent(
                        r.componentType,
                        r.componentId,
                      );
                      return (
                        <tr key={idx} className="hover:bg-[#F6F6F6]/60">
                          <td className="px-4 py-2.5 font-medium text-[#0A0A0A]">
                            {comp.name}
                          </td>
                          <td className="px-4 py-2.5 text-center text-[#525252] font-mono">
                            {r.qty} {comp.uom}
                          </td>
                          <td className="px-4 py-2.5 text-right font-semibold text-[#0A0A0A]">
                            {formatRupiah(r.subtotal)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot className="bg-[#F6F6F6] font-bold text-[#0A0A0A] border-t border-[#E2E2E2]">
                    <tr>
                      <td colSpan={2} className="px-4 py-2.5 text-right">
                        Total HPP per Porsi:
                      </td>
                      <td className="px-4 py-2.5 text-right text-[#1D7F0E]">
                        {formatRupiah(detail.hpp.hppIdr)}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            )}
          </>
        )}

        <div className="text-right">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-xs font-bold text-[#525252] hover:bg-[#F6F6F6] rounded-xl transition"
          >
            Tutup
          </button>
        </div>
      </div>
    </Modal>
  );
};
