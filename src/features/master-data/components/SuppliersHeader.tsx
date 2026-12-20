import React from "react";
import { Plus, Truck } from "lucide-react";
import { Button } from "antd";

interface SuppliersHeaderProps {
  onOpenAdd: () => void;
}

export const SuppliersHeader: React.FC<SuppliersHeaderProps> = ({
  onOpenAdd,
}) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gradient-to-r from-[#0066FF]/10 to-[#48C92B]/10 p-5 rounded-2xl border border-[#E2E2E2]">
      <div>
        <h1 className="text-xl md:text-2xl font-bold text-[#0A0A0A] flex items-center gap-2">
          <Truck className="w-6 h-6 text-[#0066FF]" />
          Master Supplier & Vendor Mitra
        </h1>
        <p className="text-sm text-[#525252]">
          Kelola data rekanan pemasok bahan baku, kontak PIC pemesanan, dan waktu pengiriman (lead time).
        </p>
      </div>

      <Button
        type="primary"
        icon={<Plus className="w-4 h-4" />}
        style={{ backgroundColor: "#0066FF", borderColor: "#0066FF" }}
        className="rounded-xl font-bold"
        onClick={onOpenAdd}
      >
        Tambah Supplier Baru
      </Button>
    </div>
  );
};
