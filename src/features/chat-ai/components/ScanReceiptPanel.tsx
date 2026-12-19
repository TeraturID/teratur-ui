import React, { type ChangeEvent } from "react";
import { X, Sparkles, Camera, ChevronRight } from "lucide-react";
import type { ExtractedReceiptData } from "@/features/chat-ai/types";
import { FILE_SIZE_LIMIT_MB, rupiah } from "@/features/chat-ai/data/chatHelpers";
import { DEMO_RECEIPTS } from "@/features/chat-ai/data/demoReceipts";

interface ScanReceiptPanelProps {
  onClose: () => void;
  onFileSelect: (e: ChangeEvent<HTMLInputElement>) => void;
  onDemoScan: (preset: ExtractedReceiptData, idx: number) => void;
}

export const ScanReceiptPanel: React.FC<ScanReceiptPanelProps> = ({
  onClose,
  onFileSelect,
  onDemoScan,
}) => (
  <div className="border-2 border-dashed border-[#C7D2FE] bg-[#F5F3FF] rounded-xl sm:rounded-2xl p-3 sm:p-4 space-y-3">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 bg-[#4F46E5] rounded-lg flex items-center justify-center shrink-0">
          <Sparkles className="w-4 h-4 text-amber-300" />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-extrabold text-[#3730A3] truncate">
            ✨ Scan Struk Belanja via AI
          </p>
          <p className="text-[10px] text-[#6366F1] truncate">
            Upload foto nota fisik atau coba preset demo
          </p>
        </div>
      </div>
      <button
        onClick={onClose}
        className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-white transition cursor-pointer shrink-0"
      >
        <X className="w-4 h-4" />
      </button>
    </div>

    <label className="relative border-2 border-dashed border-[#C7D2FE] hover:border-[#4F46E5] bg-white rounded-xl p-3 sm:p-4 flex flex-col items-center gap-1.5 sm:gap-2 cursor-pointer transition group text-center">
      <input
        type="file"
        accept="image/*"
        onChange={onFileSelect}
        className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
      />
      <Camera className="w-6 h-6 sm:w-7 sm:h-7 text-[#6366F1] group-hover:scale-110 transition" />
      <p className="text-xs font-bold text-[#3730A3]">
        Unggah Foto Struk / Nota Fisik
      </p>
      <p className="text-[10px] text-slate-500">
        JPG, PNG, HEIF — Maks {FILE_SIZE_LIMIT_MB}MB
      </p>
      <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold text-[#4F46E5] bg-[#EEF2FF] border border-[#C7D2FE] px-3 py-1 rounded-full">
        📎 Pilih Berkas
      </span>
    </label>

    <div>
      <p className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wide mb-2 flex items-center gap-1">
        <Sparkles className="w-3 h-3 text-amber-500" /> Coba Preset
        Struk Demo:
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
        {DEMO_RECEIPTS.map((preset, idx) => (
          <button
            key={idx}
            onClick={() => onDemoScan(preset, idx)}
            className="text-left p-2.5 sm:p-3 rounded-xl bg-white border border-slate-200 hover:border-[#4F46E5] hover:bg-[#F5F3FF] transition group shadow-xs cursor-pointer"
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[9px] sm:text-[10px] font-bold text-purple-700 bg-purple-50 px-1.5 py-0.5 rounded">
                Demo #{idx + 1}
              </span>
              <span className="text-[9px] sm:text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                {preset.confidence}%
              </span>
            </div>
            <p className="text-xs font-bold text-slate-800 group-hover:text-[#4F46E5] transition leading-tight truncate">
              {preset.merchant}
            </p>
            <p className="text-[10px] text-slate-500 mt-0.5 truncate">
              {preset.itemName}
            </p>
            <div className="flex items-center justify-between mt-2 pt-1.5 border-t border-slate-100">
              <span className="text-xs font-black text-rose-600">
                {rupiah(preset.total)}
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-[#4F46E5] group-hover:translate-x-0.5 transition" />
            </div>
          </button>
        ))}
      </div>
    </div>
  </div>
);
