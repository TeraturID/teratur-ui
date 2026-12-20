import React from "react";
import { useDaftarProdukTable } from "@/features/produk/hooks/useDaftarProdukTable";
import { ProdukSummaryCards } from "@/features/produk/components/ProdukSummaryCards";
import { ProdukActionBar } from "@/features/produk/components/ProdukActionBar";
import { ProdukTable } from "@/features/produk/components/ProdukTable";
import { ProductRecipeModal } from "@/features/produk/components/ProductRecipeModal";
import { ProductEditModal } from "@/features/produk/components/ProductEditModal";

interface DaftarProdukTableProps {
  onSwitchToCreate: () => void;
}

export const DaftarProdukTable: React.FC<DaftarProdukTableProps> = ({
  onSwitchToCreate,
}) => {
  const d = useDaftarProdukTable();

  return (
    <div className="space-y-6">
      {/* Top Banner KPI */}
      <ProdukSummaryCards
        totalMenu={d.totalMenu}
        activeCount={d.activeCount}
        categoryCount={d.categoryCount}
        topCategory={d.topCategory}
      />

      {/* Action Bar (Search, Category Filter, and Add Button) */}
      <ProdukActionBar
        searchQuery={d.searchQuery}
        onSearchChange={d.setSearchQuery}
        categories={d.categories}
        selectedKategori={d.selectedKategori}
        onKategoriChange={d.setSelectedKategori}
        onSwitchToCreate={onSwitchToCreate}
      />

      {/* Product Table */}
      <ProdukTable
        isLoading={d.isLoading}
        filteredProducts={d.filteredProducts}
        rupiah={d.rupiah}
        onOpenRecipe={d.handleOpenRecipe}
        onOpenEdit={d.handleOpenEdit}
        onDelete={d.handleDelete}
        onSwitchToCreate={onSwitchToCreate}
      />

      {/* Modal Detail Resep & Breakdown HPP */}
      <ProductRecipeModal
        open={d.isRecipeModalOpen}
        product={d.selectedProductForRecipe}
        onCancel={() => d.setIsRecipeModalOpen(false)}
      />

      {/* Modal Edit Produk */}
      <ProductEditModal
        open={d.isEditModalOpen}
        form={d.editForm}
        onCancel={() => d.setIsEditModalOpen(false)}
        onFinish={d.handleSaveEdit}
      />
    </div>
  );
};
