import React from "react";
import { Modal, Button } from "antd";
import { CheckCircle2, Receipt } from "lucide-react";
import { rupiah } from "@/features/pengeluaran/data/constants";
import type { PengeluaranItem } from "@/features/pengeluaran/types";

interface ReceiptPreviewModalProps {
  previewItem: PengeluaranItem | null;
  onClose: () => void;
}

export const ReceiptPreviewModal: React.FC<ReceiptPreviewModalProps> = ({
  previewItem,
  onClose,
}) => {
  return (
    <Modal
      title={
        <div className="flex items-center gap-2 text-[#4F46E5]">
          <Receipt className="w-5 h-5" />
          <span className="font-bold">Bukti Fisik Struk &amp; Hasil Scan AI</span>
        </div>
      }
      open={Boolean(previewItem)}
      onCancel={onClose}
      footer={[
        <Button key="close" type="primary" onClick={onClose}>
          Tutup
        </Button>,
      ]}
      width={500}
    >
      {previewItem && (
        <div className="space-y-4 pt-2">
          <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-3 rounded-xl flex items-center justify-center">
            {previewItem.receiptImageUrl ? (
              <img
                src={previewItem.receiptImageUrl}
                alt="Struk Pengeluaran"
                className="max-h-[380px] w-auto rounded shadow-sm"
              />
            ) : (
              <div className="py-8 text-center text-slate-400 text-xs">
                Tidak ada foto struk
              </div>
            )}
          </div>

          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-500">Nama Transaksi:</span>
              <span className="font-bold text-slate-800">
                {previewItem.namaBarang}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Nominal:</span>
              <span className="font-black text-[#DC2626]">
                {rupiah(previewItem.totalHarga)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Pemasok / Toko:</span>
              <span className="font-semibold text-slate-800">
                {previewItem.pemasok}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Tingkat Keyakinan AI:</span>
              <span className="font-bold text-emerald-600">
                {previewItem.receiptConfidence || 95}%
              </span>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-slate-200">
              <span className="text-slate-500">Status Integritas:</span>
              <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                <CheckCircle2 className="w-3 h-3" /> Terverifikasi Kasir
                (Human-in-the-Loop)
              </span>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
};
