import React from "react";
import { Plus, Warehouse } from "lucide-react";
import { Button } from "antd";

interface WarehousesHeaderProps {
  onOpenAdd: () => void;
}

export const WarehousesHeader: React.FC<WarehousesHeaderProps> = ({
  onOpenAdd,
}) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gradient-to-r from-[#0052CC]/10 to-[#0066FF]/10 p-5 rounded-2xl border border-[#E2E2E2]">
      <div>
        <h1 className="text-xl md:text-2xl font-bold text-[#0A0A0A] flex items-center gap-2">
          <Warehouse className="w-6 h-6 text-[#0052CC]" />
          Master Gudang & Lokasi Simpan
        </h1>
        <p className="text-sm text-[#525252]">
          Kelola titik penyimpanan bahan baku, monitor kapasitas ruang, suhu chiller, dan penanggung jawab gudang.
        </p>
      </div>

      <Button
        type="primary"
        icon={<Plus className="w-4 h-4" />}
        style={{ backgroundColor: "#0066FF", borderColor: "#0066FF" }}
        className="rounded-xl font-bold"
        onClick={onOpenAdd}
      >
        Tambah Gudang Baru
      </Button>
    </div>
  );
};
