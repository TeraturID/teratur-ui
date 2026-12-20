import React from "react";
import { RefreshCw, ShieldCheck } from "lucide-react";
import type { ExtractedReceiptData } from "@/features/chat-ai/types";
import { rupiah } from "@/features/chat-ai/data/chatHelpers";

interface ReceiptFormFieldsProps {
  receiptData: ExtractedReceiptData;
  editMerchant: string;
  onEditMerchantChange: (value: string) => void;
  editItem: string;
  onEditItemChange: (value: string) => void;
  editTotal: number;
  onEditTotalChange: (value: number) => void;
  isChecked: boolean;
  onCheckedChange: (value: boolean) => void;
  messageId: string;
  onVerify: (msgId: string) => void;
  onReject: (msgId: string) => void;
  verified?: boolean;
}

export const ReceiptFormFields: React.FC<ReceiptFormFieldsProps> = ({
  receiptData: r,
  editMerchant,
  onEditMerchantChange,
  editItem,
  onEditItemChange,
  editTotal,
  onEditTotalChange,
  isChecked,
  onCheckedChange,
  messageId,
  onVerify,
  onReject,
  verified,
}) => (
  <div className="flex-1 space-y-2 min-w-0">
    {/* Merchant */}
    <div>
      <label className="text-[10px] font-bold text-[#525252] uppercase tracking-wide flex items-center gap-1">
        Nama Toko / Pemasok{" "}
        <span className="bg-[#EBF3FF] text-[#0066FF] px-1 rounded text-[9px]">
          Auto-fill
        </span>
      </label>
      <input
        value={editMerchant}
        onChange={(e) => onEditMerchantChange(e.target.value)}
        className="w-full mt-0.5 text-xs font-semibold text-[#0A0A0A] bg-white border border-[#E2E2E2] rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-[#0066FF]"
      />
    </div>

    {/* Item */}
    <div>
      <label className="text-[10px] font-bold text-[#525252] uppercase tracking-wide flex items-center gap-1">
        Nama Barang / Biaya{" "}
        <span className="bg-[#EBF3FF] text-[#0066FF] px-1 rounded text-[9px]">
          Auto-fill
        </span>
      </label>
      <input
        value={editItem}
        onChange={(e) => onEditItemChange(e.target.value)}
        className="w-full mt-0.5 text-xs font-semibold text-[#0A0A0A] bg-white border border-[#E2E2E2] rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-[#0066FF]"
      />
    </div>

    {/* Detail Row */}
    <div className="grid grid-cols-2 xs:grid-cols-3 gap-1.5 sm:gap-2 text-[10px] sm:text-[11px]">
      <div className="bg-white rounded-lg p-2 border border-[#E2E2E2]">
        <p className="text-[#525252] font-bold">Qty</p>
        <p className="font-extrabold text-[#0A0A0A] mt-0.5 truncate">
          {r.qty} {r.satuan}
        </p>
      </div>
      <div className="bg-white rounded-lg p-2 border border-[#E2E2E2]">
        <p className="text-[#525252] font-bold">Harga Satuan</p>
        <p className="font-extrabold text-[#0A0A0A] mt-0.5 truncate">
          {rupiah(r.hargaSatuan)}
        </p>
      </div>
      <div className="col-span-2 xs:col-span-1 bg-white rounded-lg p-2 border border-[#E2E2E2]">
        <p className="text-[#525252] font-bold">Metode Bayar</p>
        <p className="font-extrabold text-[#0A0A0A] mt-0.5 truncate">
          {r.metodeBayar}
        </p>
      </div>
    </div>

    {/* Total Editable */}
    <div className="bg-white border border-amber-300 rounded-xl p-2 sm:p-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
      <div>
        <p className="text-[10px] font-bold text-[#525252]">
          TOTAL TAGIHAN (Edit jika perlu)
        </p>
        <p className="text-[9px] sm:text-[10px] text-[#525252]">
          Verifikasi nominal dengan nota fisik
        </p>
      </div>
      <input
        type="number"
        value={editTotal}
        onChange={(e) => onEditTotalChange(Number(e.target.value))}
        className="text-left sm:text-right text-base font-black text-rose-600 bg-transparent border-b-2 border-rose-300 focus:outline-none focus:border-rose-500 w-full sm:w-32"
      />
    </div>

    {/* Checkbox */}
    <label className="flex items-start gap-2 bg-white border border-[#E2E2E2] rounded-xl p-2.5 cursor-pointer">
      <input
        type="checkbox"
        checked={isChecked}
        onChange={(e) => onCheckedChange(e.target.checked)}
        className="mt-0.5 w-3.5 h-3.5 accent-[#1D7F0E] shrink-0"
      />
      <span className="text-[10px] sm:text-[11px] text-[#525252] font-semibold leading-snug">
        Saya (Kasir/Pemilik) telah memverifikasi angka di layar sesuai
        nota fisik
      </span>
    </label>

    {/* Actions */}
    {!verified && (
      <div className="flex flex-col xs:flex-row gap-2 pt-1">
        <button
          onClick={() => onReject(messageId)}
          className="w-full xs:flex-1 flex items-center justify-center gap-1.5 text-[11px] font-bold text-[#525252] bg-white border border-[#E2E2E2] hover:bg-[#F6F6F6] py-2.5 rounded-xl transition cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Scan Ulang
        </button>
        <button
          onClick={() => isChecked && onVerify(messageId)}
          disabled={!isChecked}
          className={`w-full xs:flex-1 flex items-center justify-center gap-1.5 text-[11px] font-bold py-2.5 rounded-xl transition ${
            isChecked
              ? "bg-[#48C92B] hover:bg-[#1D7F0E] text-[#0A0A0A] hover:text-white shadow-sm cursor-pointer"
              : "bg-[#F6F6F6] text-[#525252] cursor-not-allowed"
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" /> Simpan ke Kas
        </button>
      </div>
    )}
  </div>
);
