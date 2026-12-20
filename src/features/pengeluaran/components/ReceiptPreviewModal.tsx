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
        <div className="flex items-center gap-2 text-[#0066FF]">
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
          <div className="bg-[#F6F6F6] border border-[#E2E2E2] p-3 rounded-xl flex items-center justify-center">
            {previewItem.receiptImageUrl ? (
              <img
                src={previewItem.receiptImageUrl}
                alt="Struk Pengeluaran"
                className="max-h-[380px] w-auto rounded shadow-sm"
              />
            ) : (
              <div className="py-8 text-center text-[#525252] text-xs">
                Tidak ada foto struk
              </div>
            )}
          </div>

          <div className="bg-[#F6F6F6] p-3 rounded-xl border border-[#E2E2E2] space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-[#525252]">Nama Transaksi:</span>
              <span className="font-bold text-[#0A0A0A]">
                {previewItem.namaBarang}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#525252]">Nominal:</span>
              <span className="font-black text-[#DC2626]">
                {rupiah(previewItem.totalHarga)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#525252]">Pemasok / Toko:</span>
              <span className="font-semibold text-[#0A0A0A]">
                {previewItem.pemasok}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#525252]">Tingkat Keyakinan AI:</span>
              <span className="font-bold text-[#1D7F0E]">
                {previewItem.receiptConfidence || 95}%
              </span>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-[#E2E2E2]">
              <span className="text-[#525252]">Status Integritas:</span>
              <span className="inline-flex items-center gap-1 bg-[#ECFAE9] text-[#1D7F0E] text-[10px] font-bold px-2 py-0.5 rounded-full">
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
