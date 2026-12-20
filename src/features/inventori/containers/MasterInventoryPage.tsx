import React from "react";
import { Alert } from "antd";
import { MainLayout } from "@/app/layouts/MainLayout";
import { useMasterInventory } from "@/features/inventori/hooks/useMasterInventory";
import { InventoryHeader } from "@/features/inventori/components/InventoryHeader";
import { InventorySummaryCards } from "@/features/inventori/components/InventorySummaryCards";
import { InventoryFilterBar } from "@/features/inventori/components/InventoryFilterBar";
import { InventoryTable } from "@/features/inventori/components/InventoryTable";
import { StockAdjustmentModal } from "@/features/inventori/components/StockAdjustmentModal";
import { StockHistoryModal } from "@/features/inventori/components/StockHistoryModal";

export const MasterInventoryPage: React.FC = () => {
  const inventory = useMasterInventory();

  return (
    <MainLayout>
      <div className="space-y-6">
        <InventoryHeader
          onOpenAdjustment={() => inventory.setIsStockModalOpen(true)}
        />
        <InventorySummaryCards
          displayInventory={inventory.displayInventory}
        />
        <InventoryFilterBar
          searchQuery={inventory.searchQuery}
          onSearchChange={inventory.setSearchQuery}
          selectedTipe={inventory.selectedTipe}
          onTipeChange={inventory.setSelectedTipe}
        />
        {inventory.isError && (
          <Alert
            type="error"
            showIcon
            message="Gagal memuat data persediaan dari server."
            className="rounded-xl"
          />
        )}
        <InventoryTable
          items={inventory.filteredInventory}
          isLoading={inventory.isLoading}
          onAdjust={inventory.openAdjustment}
          onHistory={inventory.openHistory}
        />
        <StockAdjustmentModal
          open={inventory.isStockModalOpen}
          form={inventory.form}
          displayInventory={inventory.displayInventory}
          isCreatingAdjustment={inventory.isCreatingAdjustment}
          onClose={() => inventory.setIsStockModalOpen(false)}
          onFinish={inventory.handleStockAdjustment}
        />
        <StockHistoryModal
          open={inventory.isHistoryModalOpen}
          historyItem={inventory.historyItem}
          onClose={() => inventory.setIsHistoryModalOpen(false)}
        />
      </div>
    </MainLayout>
  );
};
