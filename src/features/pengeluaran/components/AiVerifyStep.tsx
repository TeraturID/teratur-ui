import React from "react";
import { ShieldCheck } from "lucide-react";
import { Tag } from "antd";
import { AiVerifyForm } from "@/features/pengeluaran/components/AiVerifyForm";
import { ReceiptPreviewPanel } from "@/features/pengeluaran/components/ReceiptPreviewPanel";
import type { PengeluaranModalState } from "@/features/pengeluaran/hooks/usePengeluaranModal";

interface AiVerifyStepProps {
  modal: PengeluaranModalState;
}

export const AiVerifyStep: React.FC<AiVerifyStepProps> = ({ modal }) => {
  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-300 p-3.5 rounded-2xl">
        <div className="flex items-start gap-2.5">
          <ShieldCheck className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="text-xs text-amber-900">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-black text-amber-950 text-xs sm:text-sm">
                🛡️ Verifikasi Kasir / Pemilik Toko (Human-in-the-Loop)
              </span>
              <Tag color="gold" className="m-0 text-[10px] font-bold">
                AI Pre-filled (Wajib Ditinjau)
              </Tag>
            </div>
            <p className="mt-1 text-amber-800 leading-relaxed">
              Data struk di bawah ini telah diekstrak sementara oleh AI.{" "}
              <b>Silakan cocokkan angka nominal &amp; rincian barang</b> di
              layar dengan foto nota fisik sebelum menekan tombol{" "}
              <b>Simpan Pengeluaran</b>. Anda bebas mengedit kolom jika terdapat
              kesalahan baca AI.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
        <ReceiptPreviewPanel
          currentReceiptImage={modal.currentReceiptImage}
          selectedReceipt={modal.selectedReceipt}
          customFileName={modal.customFileName}
          onResetSelect={() => modal.setScanStep("select")}
        />
        <AiVerifyForm
          form={modal.form}
          calcTotal={modal.calcTotal}
          isVerified={modal.isVerified}
          onVerifiedChange={modal.setIsVerified}
          onFinish={modal.handleFinish}
          onValuesChange={modal.handleFormValuesChange}
          onResetSelect={() => modal.setScanStep("select")}
        />
      </div>
    </div>
  );
};
