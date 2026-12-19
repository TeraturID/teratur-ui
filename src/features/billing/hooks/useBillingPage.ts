import { useState } from "react";
import { message } from "antd";
import { useBilling } from "@/features/billing/hooks/useBilling";
import { DEFAULT_INVOICES } from "@/features/billing/data/invoiceRecords";
import type { InvoiceRecord } from "@/features/billing/types";

export const useBillingPage = () => {
  const [invoices] = useState<InvoiceRecord[]>(DEFAULT_INVOICES);
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annually">(
    "monthly",
  );
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  const [selectedPlanToUpgrade, setSelectedPlanToUpgrade] =
    useState<string>("Enterprise");
  const [selectedPaymentMethod, setSelectedPaymentMethod] =
    useState<string>("bca_va");

  useBilling();

  const openUpgrade = (plan: string) => {
    setSelectedPlanToUpgrade(plan);
    setIsUpgradeModalOpen(true);
  };

  const handleProcessUpgrade = () => {
    message.success(
      `Instruksi pembayaran upgrade ke ${selectedPlanToUpgrade} telah dibuat!`,
    );
    setIsUpgradeModalOpen(false);
  };

  const handleDownloadInvoice = (invoiceNo: string) => {
    message.success(`Faktur tagihan ${invoiceNo} berhasil diunduh.`);
  };

  const handleAutoRenewal = () => {
    message.info("Fitur auto-debet perpanjangan sudah aktif.");
  };

  return {
    invoices,
    billingCycle,
    setBillingCycle,
    isUpgradeModalOpen,
    setIsUpgradeModalOpen,
    selectedPlanToUpgrade,
    selectedPaymentMethod,
    setSelectedPaymentMethod,
    openUpgrade,
    handleProcessUpgrade,
    handleDownloadInvoice,
    handleAutoRenewal,
  };
};

export type BillingPageState = ReturnType<typeof useBillingPage>;
