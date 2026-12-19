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
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gradient-to-r from-[#337DBC]/10 to-[#84C163]/10 p-5 rounded-2xl border border-[#E9EDF3]">
      <div>
        <h1 className="text-xl md:text-2xl font-bold text-[#1E293B] flex items-center gap-2">
          <Truck className="w-6 h-6 text-[#337DBC]" />
          Master Supplier & Vendor Mitra
        </h1>
        <p className="text-sm text-[#64748B]">
          Kelola data rekanan pemasok bahan baku, kontak PIC pemesanan, dan waktu pengiriman (lead time).
        </p>
      </div>

      <Button
        type="primary"
        icon={<Plus className="w-4 h-4" />}
        style={{ backgroundColor: "#337DBC", borderColor: "#337DBC" }}
        className="rounded-xl font-bold"
        onClick={onOpenAdd}
      >
        Tambah Supplier Baru
      </Button>
    </div>
  );
};
