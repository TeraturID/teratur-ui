import React from "react";
import { Package, X } from "lucide-react";
import type { WasteFormProps } from "../types";
import { DashboardWasteForm } from "./DashboardWasteForm";

export const DashboardWasteModal: React.FC<WasteFormProps> = (props) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
    <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
      <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
        <div className="flex items-center gap-2">
          <Package className="w-5 h-5 text-[#337DBC]" />
          <h3 className="font-bold text-slate-900 text-base">
            Pencatatan Food Waste & Kerusakan
          </h3>
        </div>
        <button
          onClick={props.onClose}
          className="p-1 rounded-lg text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <DashboardWasteForm {...props} />
    </div>
  </div>
);
