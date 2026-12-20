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
          subscription={b.subscription}
          isLoading={b.isLoadingSubscription}
          isError={Boolean(b.subscriptionError)}
          onRetry={() => b.refetchSubscription()}
        />
        <PricingTierSection
          billingCycle={b.billingCycle}
          currentPlanCode={b.subscription?.planCode}
          onSelectPlan={b.openUpgrade}
        />
        <InvoiceHistoryTable />
        <UpgradePlanModal
          open={b.isUpgradeModalOpen}
          planName={b.selectedPlanToUpgrade}
          billingCycle={b.billingCycle}
          onClose={() => b.setIsUpgradeModalOpen(false)}
        />
      </div>
    </MainLayout>
  );
};
