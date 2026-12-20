import React from "react";
import { MainLayout } from "@/app/layouts/MainLayout";
import { useMasterBahanBaku } from "@/features/master-data/hooks/useMasterBahanBaku";
import { MasterBahanBakuHeader } from "@/features/master-data/components/MasterBahanBakuHeader";
import { MasterBahanBakuFilters } from "@/features/master-data/components/MasterBahanBakuFilters";
import { MasterBahanBakuTable } from "@/features/master-data/components/MasterBahanBakuTable";
import { BahanBakuAddModal } from "@/features/master-data/components/BahanBakuAddModal";
import { BahanBakuEditModal } from "@/features/master-data/components/BahanBakuEditModal";

export const MasterBahanBakuPage: React.FC = () => {
  const b = useMasterBahanBaku();

  return (
    <MainLayout>
      <div className="space-y-6">
        <MasterBahanBakuHeader onOpenAdd={() => b.setIsModalOpen(true)} />
        <MasterBahanBakuFilters
          searchQuery={b.searchQuery}
          onSearchChange={b.setSearchQuery}
          selectedKategori={b.selectedKategori}
          onKategoriChange={b.setSelectedKategori}
        />
        <MasterBahanBakuTable
          isLoading={b.isLoading}
          isError={b.isError}
          onRetry={() => b.refetch()}
          filteredData={b.filteredData}
          rupiah={b.rupiah}
          onEdit={b.handleOpenEdit}
          onDelete={b.handleDelete}
        />
        <BahanBakuAddModal
          open={b.isModalOpen}
          form={b.form}
          isCreating={b.isCreating}
          onCancel={() => b.setIsModalOpen(false)}
          onFinish={b.handleAdd}
        />
        <BahanBakuEditModal
          open={b.isEditModalOpen}
          form={b.editForm}
          onCancel={() => b.setIsEditModalOpen(false)}
          onFinish={b.handleSaveEdit}
        />
      </div>
    </MainLayout>
  );
};
