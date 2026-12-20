import React from "react";
import { Button, Modal, Radio } from "antd";
import { CreditCard, QrCode } from "lucide-react";

interface UpgradePlanModalProps {
  open: boolean;
  planName: string;
  billingCycle: "monthly" | "annually";
  paymentMethod: string;
  onPaymentMethodChange: (method: string) => void;
  onClose: () => void;
  onProcess: () => void;
}

export const UpgradePlanModal: React.FC<UpgradePlanModalProps> = ({
  open,
  planName,
  billingCycle,
  paymentMethod,
  onPaymentMethodChange,
  onClose,
  onProcess,
}) => {
  let total = "Rp 149.000";
  if (planName === "Enterprise Scale") {
    total =
      billingCycle === "monthly" ? "Rp 899.000" : "Rp 8.628.000 / thn";
  }

  return (
    <Modal
      title={`Konfirmasi Upgrade Paket: ${planName}`}
      open={open}
      onCancel={onClose}
      footer={null}
    >
      <div className="space-y-4 pt-2">
        <div className="p-4 bg-[#F6F6F6] rounded-xl border border-[#E2E2E2]/80 text-xs space-y-1.5">
          <div className="flex justify-between">
            <span className="text-[#525252]">Paket yang dipilih:</span>
            <span className="font-bold text-[#0A0A0A]">{planName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#525252]">Siklus Penagihan:</span>
            <span className="font-semibold text-[#0A0A0A]">
              {billingCycle === "monthly"
                ? "Bulanan"
                : "Tahunan (Hemat 20%)"}
            </span>
          </div>
          <div className="flex justify-between border-t border-[#E2E2E2] pt-2 text-sm font-extrabold text-[#0A0A0A]">
            <span>Total Tagihan:</span>
            <span className="text-[#0066FF]">{total}</span>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#525252] mb-2">
            Pilih Metode Pembayaran
          </label>
          <Radio.Group
            value={paymentMethod}
            onChange={(e) => onPaymentMethodChange(e.target.value)}
            className="flex flex-col gap-2 w-full"
          >
            <div className="border border-[#E2E2E2] rounded-xl p-3 flex items-center justify-between transition-[border-color,background-color] duration-200 hover:border-[#0066FF]/30 hover:bg-[#F6F6F6]/60">
              <Radio value="bca_va">BCA Virtual Account (Otomatis)</Radio>
              <span className="text-[10px] font-bold text-[#525252]">
                Verifikasi Instan
              </span>
            </div>
            <div className="border border-[#E2E2E2] rounded-xl p-3 flex items-center justify-between transition-[border-color,background-color] duration-200 hover:border-[#0066FF]/30 hover:bg-[#F6F6F6]/60">
              <Radio value="mandiri_va">Mandiri Livin Virtual Account</Radio>
              <span className="text-[10px] font-bold text-[#525252]">
                Verifikasi Instan
              </span>
            </div>
            <div className="border border-[#E2E2E2] rounded-xl p-3 flex items-center justify-between transition-[border-color,background-color] duration-200 hover:border-[#0066FF]/30 hover:bg-[#F6F6F6]/60">
              <Radio value="qris">QRIS / GoPay / ShopeePay</Radio>
              <QrCode className="w-4 h-4 text-[#525252]" />
            </div>
            <div className="border border-[#E2E2E2] rounded-xl p-3 flex items-center justify-between transition-[border-color,background-color] duration-200 hover:border-[#0066FF]/30 hover:bg-[#F6F6F6]/60">
              <Radio value="cc">
                Kartu Kredit / Debit Visa & Mastercard
              </Radio>
              <CreditCard className="w-4 h-4 text-[#525252]" />
            </div>
          </Radio.Group>
        </div>

        <div className="flex justify-end gap-2 pt-3 border-t border-[#E2E2E2]">
          <Button onClick={onClose}>Batal</Button>
          <Button
            type="primary"
            onClick={onProcess}
            style={{ backgroundColor: "#0066FF", borderColor: "#0066FF" }}
          >
            Lanjutkan Pembayaran
          </Button>
        </div>
      </div>
    </Modal>
  );
};
