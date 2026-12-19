import React from "react";
import type { BahanDbItem, RecipeRow } from "@/features/produk/types";
import { ProdukRecipeRow } from "@/features/produk/components/ProdukRecipeRow";

interface ProdukRecipeCardProps {
  rows: RecipeRow[];
  bahanDB: BahanDbItem[];
  rupiah: (n: number) => string;
  getBahan: (skuCode: string) => BahanDbItem;
  onAddRow: () => void;
  onUpdateRow: (id: number, key: "bahanSku" | "qty", value: string) => void;
  onRemoveRow: (id: number) => void;
}

export const ProdukRecipeCard: React.FC<ProdukRecipeCardProps> = ({
  rows,
  bahanDB,
  rupiah,
  getBahan,
  onAddRow,
  onUpdateRow,
  onRemoveRow,
}) => {
  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm shadow-slate-200/50 overflow-hidden">
      <div className="p-5 pb-2 border-b border-slate-100">
        <p className="font-semibold text-base text-slate-800">
          Kartu Resep per 1 Menu
        </p>
        <p className="text-sm text-slate-500">
          Pilih bahan dari Master Bahan Baku — biaya per unit terisi otomatis dari database.
        </p>
      </div>
      <div className="px-5 py-3">
        {rows.length === 0 ? (
          <div className="py-6 text-center text-sm text-slate-400">
            Belum ada bahan. Klik "Tambah Bahan/Kemasan" untuk mulai
            menyusun resep.
          </div>
        ) : (
          rows.map((r) => (
            <ProdukRecipeRow
              key={r.id}
              row={r}
              bahanDB={bahanDB}
              rupiah={rupiah}
              getBahan={getBahan}
              onUpdateRow={onUpdateRow}
              onRemoveRow={onRemoveRow}
            />
          ))
        )}
      </div>
      <div className="px-5 pb-5 pt-1">
        <button
          type="button"
          onClick={onAddRow}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-dashed border-[#84C163] bg-[#F0F9EC] text-[#337DBC] rounded-xl font-bold text-xs hover:bg-[#E2F2DB] transition cursor-pointer"
        >
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Tambah Bahan/Kemasan
        </button>
      </div>
    </div>
  );
};
