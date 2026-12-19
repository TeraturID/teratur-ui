import React from "react";
import { useProdukForm } from "@/features/produk/hooks/useProdukForm";
import { ProdukMenuInfoCard } from "@/features/produk/components/ProdukMenuInfoCard";
import { ProdukRecipeCard } from "@/features/produk/components/ProdukRecipeCard";
import { ProdukHppSidebar } from "@/features/produk/components/ProdukHppSidebar";

export const ProdukForm: React.FC = () => {
  const f = useProdukForm();

  return (
    <div>
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6 items-start">
        {/* KOLOM KIRI */}
        <div className="space-y-5">
          <ProdukMenuInfoCard
            nama={f.nama}
            onNamaChange={f.setNama}
            kategori={f.kategori}
            onKategoriChange={f.setKategori}
            sku={f.sku}
            onSkuChange={f.setSku}
            harga={f.harga}
            onHargaChange={f.setHarga}
            jenis={f.jenis}
            onJenisChange={f.setJenis}
            onGenerateSku={f.generateSku}
          />
          <ProdukRecipeCard
            rows={f.rows}
            bahanDB={f.bahanDB}
            rupiah={f.rupiah}
            getBahan={f.getBahan}
            onAddRow={f.addRow}
            onUpdateRow={f.updateRow}
            onRemoveRow={f.removeRow}
          />
        </div>

        {/* SIDEBAR KANAN */}
        <ProdukHppSidebar
          hpp={f.hpp}
          harga={f.harga}
          m={f.m}
          rupiah={f.rupiah}
          isCreating={f.isCreating}
          onSave={f.handleSaveMenu}
        />
      </div>
    </div>
  );
};
