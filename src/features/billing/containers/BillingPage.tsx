import React from "react";
import { MainLayout } from "@/app/layouts/MainLayout";
import { useBillingPage } from "@/features/billing/hooks/useBillingPage";
import { BillingHeader } from "@/features/billing/components/BillingHeader";
import { ActivePlanCard } from "@/features/billing/components/ActivePlanCard";
import { PricingTierSection } from "@/features/billing/components/PricingTierSection";
import { InvoiceHistoryTable } from "@/features/billing/components/InvoiceHistoryTable";
import { UpgradePlanModal } from "@/features/billing/components/UpgradePlanModal";

export const BillingPage: React.FC = () => {
  const b = useBillingPage();

  return (
    <MainLayout>
      <div className="space-y-6">
        <BillingHeader
          billingCycle={b.billingCycle}
          onChangeCycle={b.setBillingCycle}
        />
        <ActivePlanCard
          onUpgrade={() => b.openUpgrade("Enterprise")}
          onAutoRenewal={b.handleAutoRenewal}
        />
        <PricingTierSection
          billingCycle={b.billingCycle}
          onSelectPlan={b.openUpgrade}
        />
        <InvoiceHistoryTable
          invoices={b.invoices}
          onDownload={b.handleDownloadInvoice}
        />
        <UpgradePlanModal
          open={b.isUpgradeModalOpen}
          planName={b.selectedPlanToUpgrade}
          billingCycle={b.billingCycle}
          paymentMethod={b.selectedPaymentMethod}
          onPaymentMethodChange={b.setSelectedPaymentMethod}
          onClose={() => b.setIsUpgradeModalOpen(false)}
          onProcess={b.handleProcessUpgrade}
        />
      </div>
    </MainLayout>
  );
};
