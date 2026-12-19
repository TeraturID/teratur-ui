import React from "react";
import { ArrowLeftRight, ClipboardCheck, Trash2 } from "lucide-react";
import type { PersediaanTab } from "@/features/inventori/types";

interface PersediaanTabsProps {
  activeTab: PersediaanTab;
  onChange: (tab: PersediaanTab) => void;
  transferCount: number;
  opnameCount: number;
  wasteCount: number;
}

export const PersediaanTabs: React.FC<PersediaanTabsProps> = ({
  activeTab,
  onChange,
  transferCount,
  opnameCount,
  wasteCount,
}) => {
  return (
    <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 pb-3">
      <button
        onClick={() => onChange("transfer")}
        className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition-[color,background-color,box-shadow,translate,scale] duration-200 ease-out active:scale-95 ${
          activeTab === "transfer"
            ? "bg-[#337DBC] text-white shadow-sm"
            : "bg-slate-100 text-[#64748B] hover:bg-slate-200"
        }`}
      >
        <ArrowLeftRight className="w-4 h-4" /> Transfer Persediaan (
        {transferCount})
      </button>

      <button
        onClick={() => onChange("opname")}
        className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition-[color,background-color,box-shadow,translate,scale] duration-200 ease-out active:scale-95 ${
          activeTab === "opname"
            ? "bg-[#84C163] text-white shadow-sm"
            : "bg-slate-100 text-[#64748B] hover:bg-slate-200"
        }`}
      >
        <ClipboardCheck className="w-4 h-4" /> Stock Opname ({opnameCount})
      </button>

      <button
        onClick={() => onChange("waste")}
        className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition-[color,background-color,box-shadow,translate,scale] duration-200 ease-out active:scale-95 ${
          activeTab === "waste"
            ? "bg-[#DC2626] text-white shadow-sm"
            : "bg-slate-100 text-[#64748B] hover:bg-slate-200"
        }`}
      >
        <Trash2 className="w-4 h-4" /> Waste & Barang Rusak ({wasteCount})
      </button>
    </div>
  );
};
