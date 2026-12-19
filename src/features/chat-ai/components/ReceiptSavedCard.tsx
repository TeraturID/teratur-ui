import React from "react";
import { BadgeCheck } from "lucide-react";
import type { ExtractedReceiptData } from "@/features/chat-ai/types";
import { rupiah } from "@/features/chat-ai/data/chatHelpers";

interface ReceiptSavedCardProps {
  receiptData: ExtractedReceiptData;
}

export const ReceiptSavedCard: React.FC<ReceiptSavedCardProps> = ({
  receiptData: r,
}) => (
  <div className="mt-3 border border-emerald-200 bg-emerald-50 rounded-2xl p-3 sm:p-3.5 flex items-center gap-3">
    <BadgeCheck className="w-6 h-6 sm:w-7 sm:h-7 text-emerald-600 shrink-0" />
    <div>
      <p className="text-xs font-extrabold text-emerald-800">
        Pengeluaran Tersimpan ke Buku Kas ✅
      </p>
      <p className="text-[10px] sm:text-[11px] text-emerald-600 mt-0.5">
        {rupiah(r.total)} · {r.merchant} · Terverifikasi Kasir
      </p>
    </div>
  </div>
);
