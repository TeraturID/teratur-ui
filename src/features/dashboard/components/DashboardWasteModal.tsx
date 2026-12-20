import React from "react";
import { Package, X } from "lucide-react";
import type { WasteFormProps } from "../types";
import { DashboardWasteForm } from "./DashboardWasteForm";

export const DashboardWasteModal: React.FC<WasteFormProps> = (props) => (
  <div className="motion-modal-overlay fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/50 backdrop-blur-xs p-4">
    <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden border border-[#E2E2E2] motion-modal-panel">
      <div className="p-5 border-b border-[#E2E2E2] flex items-center justify-between bg-[#F6F6F6]/50">
        <div className="flex items-center gap-2">
          <Package className="w-5 h-5 text-[#0066FF]" />
          <h3 className="font-bold text-[#0A0A0A] text-base">
            Pencatatan Food Waste & Kerusakan
          </h3>
        </div>
        <button
          onClick={props.onClose}
          className="p-1 rounded-lg text-[#525252] hover:bg-[#E2E2E2] hover:text-[#525252] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <DashboardWasteForm {...props} />
    </div>
  </div>
);
