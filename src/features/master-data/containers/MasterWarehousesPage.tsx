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
        <WarehousesGrid
          filteredWarehouses={w.filteredWarehouses}
          onEdit={w.handleOpenEdit}
          onDelete={w.handleDelete}
        />
        <WarehouseAddModal
          open={w.isAddModalOpen}
          form={w.addForm}
          onCancel={() => w.setIsAddModalOpen(false)}
          onFinish={w.handleCreate}
        />
        <WarehouseEditModal
          open={w.isEditModalOpen}
          form={w.editForm}
          onCancel={() => w.setIsEditModalOpen(false)}
          onFinish={w.handleUpdate}
        />
      </div>
    </MainLayout>
  );
};
