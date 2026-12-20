import React from "react";
import { Button, Modal } from "antd";
import { Info } from "lucide-react";
import { PLAN_TIERS } from "@/features/billing/data/billingPlans";

interface UpgradePlanModalProps {
  open: boolean;
  planName: string;
  billingCycle: "monthly" | "annually";
  onClose: () => void;
}

export const UpgradePlanModal: React.FC<UpgradePlanModalProps> = ({
  open,
  planName,
  billingCycle,
  onClose,
}) => {
  const tier = PLAN_TIERS.find((plan) => plan.name === planName);
  const price = tier
    ? billingCycle === "monthly"
      ? tier.monthly
      : tier.annual
    : "-";

  return (
    <Modal
      title={`Ajukan Upgrade Paket: ${planName || "-"}`}
      open={open}
      onCancel={onClose}
      footer={null}
    >
      <div className="space-y-4 pt-2">
        <div className="p-4 bg-[#F6F6F6] rounded-xl border border-[#E2E2E2]/80 text-xs space-y-1.5">
          <div className="flex justify-between">
            <span className="text-[#525252]">Paket yang dipilih:</span>
            <span className="font-bold text-[#0A0A0A]">{planName || "-"}</span>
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
            <span>Estimasi Biaya:</span>
            <span className="text-[#0066FF]">{price} / bulan</span>
          </div>
        </div>

        <div className="flex items-start gap-2.5 p-4 bg-[#EBF3FF] border border-[#EBF3FF] rounded-xl text-[#0052CC]">
          <Info className="w-4 h-4 shrink-0 mt-0.5" />
          <p className="text-xs leading-relaxed">
            Pembayaran dan perubahan paket secara mandiri belum tersedia di
            aplikasi. Hubungi tim dukungan Teratur melalui email untuk
            menyelesaikan proses upgrade paket Anda.
          </p>
        </div>

        <div className="flex justify-end gap-2 pt-3 border-t border-[#E2E2E2]">
          <Button onClick={onClose}>Tutup</Button>
          <a href="mailto:support@teratur.id?subject=Permintaan%20Upgrade%20Paket">
            <Button
              type="primary"
              style={{ backgroundColor: "#0066FF", borderColor: "#0066FF" }}
            >
              Hubungi Dukungan
            </Button>
          </a>
        </div>
      </div>
    </Modal>
  );
};
