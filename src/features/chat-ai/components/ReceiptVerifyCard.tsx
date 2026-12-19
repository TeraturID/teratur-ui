import React, { useState } from "react";
import { Receipt, ShieldCheck } from "lucide-react";
import type { ExtractedReceiptData } from "@/features/chat-ai/types";
import { ReceiptSavedCard } from "@/features/chat-ai/components/ReceiptSavedCard";
import { ReceiptFormFields } from "@/features/chat-ai/components/ReceiptFormFields";

export interface ReceiptCardProps {
  receiptData: ExtractedReceiptData;
  previewImg?: string;
  messageId: string;
  onVerify: (msgId: string) => void;
  onReject: (msgId: string) => void;
  verified?: boolean;
  saved?: boolean;
}

export const ReceiptVerifyCard: React.FC<ReceiptCardProps> = ({
  receiptData: r,
  previewImg,
  messageId,
  onVerify,
  onReject,
  verified,
  saved,
}) => {
  const [editTotal, setEditTotal] = useState(r.total);
  const [editItem, setEditItem] = useState(r.itemName);
  const [editMerchant, setEditMerchant] = useState(r.merchant);
  const [isChecked, setIsChecked] = useState(false);

  if (saved) {
    return <ReceiptSavedCard receiptData={r} />;
  }

  return (
    <div className="mt-3 border-2 border-amber-300 bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl sm:rounded-2xl overflow-hidden shadow-sm">
      {/* Banner */}
      <div className="bg-amber-400/20 px-3 sm:px-3.5 py-2 flex items-center justify-between gap-2 border-b border-amber-300">
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0" />
          <div className="min-w-0">
            <p className="text-[11px] sm:text-xs font-extrabold text-amber-950 truncate">
              🛡️ Verifikasi Human-in-the-Loop
            </p>
            <p className="text-[9px] sm:text-[10px] text-amber-700 leading-tight truncate sm:whitespace-normal">
              AI Pre-filled — Cocokkan nota fisik sebelum simpan
            </p>
          </div>
        </div>
        <span className="text-[9px] sm:text-[10px] font-bold bg-emerald-100 text-emerald-700 border border-emerald-200 px-1.5 py-0.5 rounded-full shrink-0">
          {r.confidence}% akurasi
        </span>
      </div>

      <div className="p-3 sm:p-3.5 flex flex-col md:flex-row gap-3 sm:gap-3.5">
        {/* Preview Struk */}
        <div className="w-full md:w-36 lg:w-40 shrink-0 flex flex-col items-center">
          {previewImg ? (
            <img
              src={previewImg}
              alt="Struk"
              className="w-full max-h-40 sm:max-h-48 md:max-h-52 rounded-xl border border-slate-200 shadow-xs object-contain bg-white"
            />
          ) : (
            <div className="w-full h-32 md:h-40 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-300">
              <Receipt className="w-8 h-8" />
            </div>
          )}
          <p className="text-[10px] text-slate-500 text-center mt-1.5 font-medium truncate w-full">
            No. {r.receiptNumber}
          </p>
        </div>

        {/* Form Editable */}
        <ReceiptFormFields
          receiptData={r}
          editMerchant={editMerchant}
          onEditMerchantChange={setEditMerchant}
          editItem={editItem}
          onEditItemChange={setEditItem}
          editTotal={editTotal}
          onEditTotalChange={setEditTotal}
          isChecked={isChecked}
          onCheckedChange={setIsChecked}
          messageId={messageId}
          onVerify={onVerify}
          onReject={onReject}
          verified={verified}
        />
      </div>
    </div>
  );
};
