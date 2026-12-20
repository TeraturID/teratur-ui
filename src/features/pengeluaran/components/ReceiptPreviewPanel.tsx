import React from "react";
import { Receipt, RefreshCw } from "lucide-react";
import type { DummyReceiptPreset } from "@/features/pengeluaran/types";

interface ReceiptPreviewPanelProps {
  currentReceiptImage: string;
  selectedReceipt: DummyReceiptPreset | null;
  customFileName: string;
  onResetSelect: () => void;
}

export const ReceiptPreviewPanel: React.FC<ReceiptPreviewPanelProps> = ({
  currentReceiptImage,
  selectedReceipt,
  customFileName,
  onResetSelect,
}) => {
  return (
    <div className="md:col-span-5 bg-[#F6F6F6] border border-[#E2E2E2] rounded-2xl p-3 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-extrabold text-[#525252] uppercase tracking-wide flex items-center gap-1.5">
          <Receipt className="w-3.5 h-3.5 text-[#0066FF]" />
          Bukti Nota Fisik
        </span>
        <button
          type="button"
          onClick={onResetSelect}
          className="text-[11px] font-bold text-[#0066FF] hover:underline flex items-center gap-1"
        >
          <RefreshCw className="w-3 h-3" /> Ganti Struk
        </button>
      </div>

      <div className="relative rounded-xl overflow-hidden border border-[#E2E2E2] bg-white shadow-inner max-h-[360px] flex items-center justify-center p-2">
        {currentReceiptImage ? (
          <img
            src={currentReceiptImage}
            alt="Foto Struk"
            className="max-h-[340px] w-auto object-contain rounded"
          />
        ) : (
          <div className="h-48 flex items-center justify-center text-[#525252] text-xs">
            Tidak ada gambar
          </div>
        )}
      </div>

      {selectedReceipt && (
        <div className="bg-white p-2.5 rounded-xl border border-[#E2E2E2] space-y-1.5 text-[11px]">
          {customFileName && (
            <div className="flex justify-between">
              <span className="text-[#525252]">File Unggahan:</span>
              <span className="font-semibold text-[#0A0A0A] truncate max-w-[140px]">
                {customFileName}
              </span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-[#525252]">No. Struk Terbaca:</span>
            <span className="font-bold text-[#0A0A0A]">
              {selectedReceipt.receiptNumber}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#525252]">Tingkat Keyakinan AI:</span>
            <span className="font-extrabold text-[#1D7F0E] bg-[#ECFAE9] px-1.5 rounded">
              {selectedReceipt.confidence}% (Tinggi)
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#525252]">Status Alur:</span>
            <span className="font-bold text-amber-600">
              Menunggu Verifikasi Manusia
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
