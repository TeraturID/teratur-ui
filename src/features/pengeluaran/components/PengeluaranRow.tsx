import React from "react";
import {
  BadgeCheck,
  Clock,
  Edit,
  Eye,
  Receipt,
  Sparkles,
  Trash2,
} from "lucide-react";
import {
  KATEGORI_COLORS,
  rupiah,
} from "@/features/pengeluaran/data/constants";
import type { PengeluaranItem } from "@/features/pengeluaran/types";

interface PengeluaranRowProps {
  item: PengeluaranItem;
  onPreview: (item: PengeluaranItem) => void;
  onEdit: (item: PengeluaranItem) => void;
  onDelete: (id: string) => void;
}

export const PengeluaranRow: React.FC<PengeluaranRowProps> = ({
  item,
  onPreview,
  onEdit,
  onDelete,
}) => {
  const katColor = KATEGORI_COLORS[item.kategori] || {
    bg: "bg-[#F6F6F6]",
    text: "text-[#262626]",
  };
  const isAi = item.inputMethod === "AI_RECEIPT";

  return (
    <tr className="hover:bg-[#F6F6F6] transition">
      <td className="px-4 py-3.5 text-xs text-[#525252] whitespace-nowrap">
        {item.tanggal}
      </td>
      <td className="px-4 py-3.5 font-bold text-[#0A0A0A]">
        <div className="flex items-center gap-1.5">
          <span>{item.namaBarang}</span>
          {isAi && (
            <span
              title={
                item.receiptConfidence != null
                  ? `Hasil Scan AI Vision (Akurasi ${item.receiptConfidence}%)`
                  : "Hasil Scan AI Vision"
              }
              className="inline-flex items-center gap-1 bg-[#EBF3FF] text-[#0066FF] text-[10px] font-bold px-1.5 py-0.5 rounded border border-[#EBF3FF] cursor-help shrink-0"
            >
              <Sparkles className="w-2.5 h-2.5" />
              AI Struk
            </span>
          )}
        </div>
        {item.catatan && (
          <p className="text-[10px] text-[#525252] font-normal truncate max-w-xs">
            {item.catatan}
          </p>
        )}
      </td>
      <td className="px-4 py-3.5 whitespace-nowrap">
        <span
          className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${katColor.bg} ${katColor.text}`}
        >
          {item.kategori}
        </span>
      </td>
      <td className="px-4 py-3.5 text-center whitespace-nowrap">
        {isAi ? (
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0066FF] bg-[#EBF3FF] px-2 py-0.5 rounded-md">
            <Sparkles className="w-3 h-3 text-[#0066FF]" /> AI OCR
          </span>
        ) : (
          <span className="text-[11px] font-semibold text-[#525252] bg-[#F6F6F6] px-2 py-0.5 rounded-md">
            Manual
          </span>
        )}
      </td>
      <td className="px-4 py-3.5 text-right font-medium text-[#0A0A0A] whitespace-nowrap">
        {item.jumlah}{" "}
        <span className="text-xs text-[#525252]">{item.satuan}</span>
      </td>
      <td className="px-4 py-3.5 text-right text-xs text-[#525252] whitespace-nowrap">
        {rupiah(item.hargaSatuan)}
      </td>
      <td className="px-4 py-3.5 text-right font-black text-[#0A0A0A] whitespace-nowrap">
        {rupiah(item.totalHarga)}
      </td>
      <td className="px-4 py-3.5 text-xs text-[#525252] max-w-[130px] truncate">
        {item.pemasok}
      </td>
      <td className="px-4 py-3.5 text-center whitespace-nowrap">
        <span className="text-[10px] font-semibold text-[#525252] bg-[#F6F6F6] px-2 py-1 rounded-md">
          {item.metodeBayar}
        </span>
      </td>
      <td className="px-4 py-3.5 text-center whitespace-nowrap">
        {item.statusBayar === "Lunas" && (
          <span className="inline-flex items-center gap-1 bg-[#ECFAE9] text-[#1D7F0E] text-[10px] font-bold px-2 py-1 rounded-full">
            <BadgeCheck className="w-3 h-3" /> Lunas
          </span>
        )}
        {item.statusBayar === "Belum Bayar" && (
          <span className="inline-flex items-center gap-1 bg-[#FEF3C7] text-[#D97706] text-[10px] font-bold px-2 py-1 rounded-full">
            <Clock className="w-3 h-3" /> Belum Bayar
          </span>
        )}
        {item.statusBayar === "Kredit" && (
          <span className="inline-flex items-center gap-1 bg-[#EBF3FF] text-[#0052CC] text-[10px] font-bold px-2 py-1 rounded-full">
            <Receipt className="w-3 h-3" /> Kredit
          </span>
        )}
      </td>
      <td className="px-4 py-3.5 text-center whitespace-nowrap">
        <div className="flex items-center justify-center gap-1">
          {item.receiptImageUrl && (
            <button
              onClick={() => onPreview(item)}
              className="p-1.5 hover:bg-[#EBF3FF] text-[#0066FF] rounded-lg transition"
              title="Lihat Bukti Foto Struk"
            >
              <Eye className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => onEdit(item)}
            className="p-1.5 hover:bg-[#F6F6F6] text-[#0066FF] rounded-lg transition"
            title="Edit"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(item.id)}
            className="p-1.5 hover:bg-[#FEE2E2] text-[#DC2626] rounded-lg transition"
            title="Hapus"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </td>
    </tr>
  );
};
