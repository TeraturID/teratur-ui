import { useState } from "react";
import { useBilling } from "@/features/billing/hooks/useBilling";

export const useBillingPage = () => {
  const {
    subscription,
    isLoadingSubscription,
    subscriptionError,
    refetchSubscription,
  } = useBilling();
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annually">(
    "monthly",
  );
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  const [selectedPlanToUpgrade, setSelectedPlanToUpgrade] = useState<string>("");

  const openUpgrade = (planName: string) => {
    setSelectedPlanToUpgrade(planName);
    setIsUpgradeModalOpen(true);
  };

  return {
    subscription,
    isLoadingSubscription,
    subscriptionError,
    refetchSubscription,
    billingCycle,
    setBillingCycle,
    isUpgradeModalOpen,
    setIsUpgradeModalOpen,
    selectedPlanToUpgrade,
    openUpgrade,
  };
};

export type BillingPageState = ReturnType<typeof useBillingPage>;
