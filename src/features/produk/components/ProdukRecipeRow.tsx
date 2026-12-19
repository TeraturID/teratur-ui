import React from "react";
import type { BahanDbItem, RecipeRow } from "@/features/produk/types";

interface ProdukRecipeRowProps {
  row: RecipeRow;
  bahanDB: BahanDbItem[];
  rupiah: (n: number) => string;
  getBahan: (skuCode: string) => BahanDbItem;
  onUpdateRow: (id: number, key: "bahanSku" | "qty", value: string) => void;
  onRemoveRow: (id: number) => void;
}

export const ProdukRecipeRow: React.FC<ProdukRecipeRowProps> = ({
  row: r,
  bahanDB,
  rupiah,
  getBahan,
  onUpdateRow,
  onRemoveRow,
}) => {
  const b = getBahan(r.bahanSku);
  const qty = parseFloat(r.qty) || 0;
  const cost = qty * (b?.biaya || 0);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-[1.7fr_.7fr_.6fr_.8fr_32px] gap-3 py-3 border-t border-slate-100 first:border-t-0">
      <div>
        <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
          Bahan/Kemasan
        </label>
        <select
          value={r.bahanSku}
          onChange={(e) => onUpdateRow(r.id, "bahanSku", e.target.value)}
          className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-[#84C163]/30 focus:border-[#84C163] transition appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2210%22 height=%226%22><path d=%22M0 0l5 6 5-6z%22 fill=%22%238A93A6%22/></svg>')] bg-no-repeat bg-[right_12px_center] pr-8"
        >
          {bahanDB.map((bItem) => (
            <option key={bItem.sku} value={bItem.sku}>
              {bItem.nama} · {bItem.sku} · {bItem.satuan} · Rp {bItem.biaya}/
              {bItem.satuan}
            </option>
          ))}
        </select>
        <div className="text-[10.5px] text-slate-400 mt-1 font-mono">
          Rp {b?.biaya || 0}/{b?.satuan || "pcs"}
        </div>
      </div>
      <div>
        <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
          Qty/Menu
        </label>
        <input
          type="number"
          min="0"
          placeholder="0"
          value={r.qty}
          onChange={(e) => onUpdateRow(r.id, "qty", e.target.value)}
          className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm text-slate-800 bg-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#84C163]/30 focus:border-[#84C163] transition"
        />
      </div>
      <div>
        <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
          Satuan
        </label>
        <input
          type="text"
          value={b?.satuan || "pcs"}
          disabled
          className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm bg-slate-50 text-slate-500"
        />
      </div>
      <div>
        <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
          Nilai HPP
        </label>
        <div className="font-mono font-bold text-sm text-slate-800 pt-1">
          {rupiah(cost)}
        </div>
      </div>
      <div
        className="w-8 h-8 rounded-lg border border-red-100 bg-red-50 text-red-500 flex items-center justify-center cursor-pointer hover:bg-red-500 hover:text-white transition mt-7 sm:mt-6 justify-self-end"
        onClick={() => onRemoveRow(r.id)}
        title="Hapus bahan"
      >
        <svg
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.3"
        >
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </div>
    </div>
  );
};
