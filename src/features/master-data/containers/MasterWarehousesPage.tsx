import React from "react";
import { MainLayout } from "@/app/layouts/MainLayout";
import { useMasterWarehouses } from "@/features/master-data/hooks/useMasterWarehouses";
import { WarehousesHeader } from "@/features/master-data/components/WarehousesHeader";
import { WarehousesSearch } from "@/features/master-data/components/WarehousesSearch";
import { WarehousesGrid } from "@/features/master-data/components/WarehousesGrid";
import { WarehouseAddModal } from "@/features/master-data/components/WarehouseAddModal";
import { WarehouseEditModal } from "@/features/master-data/components/WarehouseEditModal";

export const MasterWarehousesPage: React.FC = () => {
  const w = useMasterWarehouses();

  return (
    <MainLayout>
      <div className="space-y-6">
        <WarehousesHeader onOpenAdd={() => w.setIsAddModalOpen(true)} />
        <WarehousesSearch search={w.search} onSearchChange={w.setSearch} />
        {!w.hasActiveOutlet && (
          <div className="bg-amber-50 border border-amber-200 text-amber-800 text-sm rounded-xl p-4">
            Pilih outlet aktif terlebih dahulu untuk mengelola data gudang.
          </div>
        )}
        <WarehousesGrid
          filteredWarehouses={w.filteredWarehouses}
          isLoading={w.isLoading}
          isError={w.isError}
          errorMessage={w.errorMessage}
          onRetry={w.onRetry}
          onEdit={w.handleOpenEdit}
        />
        <WarehouseAddModal
          open={w.isAddModalOpen}
          form={w.addForm}
          isSubmitting={w.isCreating}
          onCancel={() => w.setIsAddModalOpen(false)}
          onFinish={w.handleCreate}
        />
        <WarehouseEditModal
          open={w.isEditModalOpen}
          form={w.editForm}
          isSubmitting={w.isUpdating}
          onCancel={() => w.setIsEditModalOpen(false)}
          onFinish={w.handleUpdate}
        />
      </div>
    </MainLayout>
  );
};
