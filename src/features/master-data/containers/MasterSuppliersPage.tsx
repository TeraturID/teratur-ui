import React from "react";
import { MainLayout } from "@/app/layouts/MainLayout";
import { useMasterSuppliers } from "@/features/master-data/hooks/useMasterSuppliers";
import { SuppliersHeader } from "@/features/master-data/components/SuppliersHeader";
import { SuppliersSummaryCards } from "@/features/master-data/components/SuppliersSummaryCards";
import { SuppliersFilterBar } from "@/features/master-data/components/SuppliersFilterBar";
import { SuppliersTable } from "@/features/master-data/components/SuppliersTable";
import { SupplierAddModal } from "@/features/master-data/components/SupplierAddModal";
import { SupplierEditModal } from "@/features/master-data/components/SupplierEditModal";

export const MasterSuppliersPage: React.FC = () => {
  const s = useMasterSuppliers();

  return (
    <MainLayout>
      <div className="space-y-6">
        <SuppliersHeader onOpenAdd={() => s.setIsAddModalOpen(true)} />
        <SuppliersSummaryCards
          totalSuppliers={s.displayData.length}
          activeSuppliers={
            s.displayData.filter((item) => item.status === "Aktif").length
          }
          inactiveSuppliers={
            s.displayData.filter((item) => item.status === "Nonaktif").length
          }
        />
        <SuppliersFilterBar search={s.search} onSearchChange={s.setSearch} />
        <SuppliersTable
          isLoadingSuppliers={s.isLoadingSuppliers}
          isError={s.isError}
          errorMessage={s.errorMessage}
          onRetry={() => s.refetchSuppliers()}
          filteredSuppliers={s.filteredSuppliers}
          onEdit={s.handleOpenEdit}
          onDelete={s.handleDelete}
        />
        <SupplierAddModal
          open={s.isAddModalOpen}
          form={s.addForm}
          onCancel={() => s.setIsAddModalOpen(false)}
          onFinish={s.handleCreateSupplier}
        />
        <SupplierEditModal
          open={s.isEditModalOpen}
          form={s.editForm}
          onCancel={() => s.setIsEditModalOpen(false)}
          onFinish={s.handleUpdateSupplier}
        />
      </div>
    </MainLayout>
  );
};
