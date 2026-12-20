import React from "react";
import { Coffee, Edit, Eye, Tag, Trash2 } from "lucide-react";
import { Popconfirm, Tag as AntTag } from "antd";
import type { ProductItem } from "@/features/produk/types";

interface ProdukTableRowProps {
  product: ProductItem;
  rupiah: (n: number) => string;
  onOpenRecipe: (product: ProductItem) => void;
  onOpenEdit: (product: ProductItem) => void;
  onDelete: (id: string, nama: string) => void;
}

export const ProdukTableRow: React.FC<ProdukTableRowProps> = ({
  product: p,
  rupiah,
  onOpenRecipe,
  onOpenEdit,
  onDelete,
}) => {
  return (
    <tr className="hover:bg-[#F6F6F6]/80 transition">
      <td className="px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#F6F6F6] border border-[#E2E2E2]/60 flex items-center justify-center text-[#1D7F0E] font-bold">
            <Coffee className="w-5 h-5" />
          </div>
          <div>
            <div className="font-bold text-[#0A0A0A]">{p.nama}</div>
            <div className="text-xs font-mono text-[#525252]">{p.sku}</div>
          </div>
        </div>
      </td>
      <td className="px-5 py-4">
        <div className="flex flex-col gap-1">
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#525252]">
            <Tag className="w-3 h-3 text-[#0066FF]" /> {p.kategori}
          </span>
          <span className="text-[11px] text-[#525252]">{p.jenis}</span>
        </div>
      </td>
      <td className="px-5 py-4 text-right font-bold text-[#0A0A0A]">
        {rupiah(p.hargaJual)}
      </td>
      <td className="px-5 py-4 text-center">
        <AntTag
          color={p.status === "Aktif" ? "success" : "default"}
          className="rounded-full font-bold px-2.5"
        >
          {p.status}
        </AntTag>
      </td>
      <td className="px-5 py-4 text-center">
        <div className="inline-flex items-center justify-center gap-1.5">
          <button
            onClick={() => onOpenRecipe(p)}
            title="Lihat Komposisi Resep & HPP"
            className="p-1.5 text-[#525252] hover:text-[#1D7F0E] hover:bg-[#F6F6F6] rounded-lg transition cursor-pointer"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={() => onOpenEdit(p)}
            title="Edit Menu"
            className="p-1.5 text-[#525252] hover:text-[#0066FF] hover:bg-[#F6F6F6] rounded-lg transition cursor-pointer"
          >
            <Edit className="w-4 h-4" />
          </button>
          <Popconfirm
            title="Hapus Menu Ini?"
            description={`Apakah Anda yakin ingin menghapus "${p.nama}"?`}
            onConfirm={() => onDelete(p.id, p.nama)}
            okText="Hapus"
            cancelText="Batal"
            okButtonProps={{ danger: true }}
          >
            <button
              title="Hapus Menu"
              className="p-1.5 text-[#525252] hover:text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </Popconfirm>
        </div>
      </td>
    </tr>
  );
};
