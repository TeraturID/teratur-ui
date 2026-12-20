import React from "react";
import { Edit, Warehouse } from "lucide-react";
import { Tag } from "antd";
import type { WarehouseItem } from "@/features/master-data/types";

interface WarehouseCardProps {
  warehouse: WarehouseItem;
  onEdit: (warehouse: WarehouseItem) => void;
}

export const WarehouseCard: React.FC<WarehouseCardProps> = ({
  warehouse: w,
  onEdit,
}) => {
  return (
    <div className="bg-white p-5 rounded-2xl border border-[#E2E2E2]/80 shadow-xs flex flex-col justify-between hover:shadow-md transition">
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#F6F6F6] text-[#0066FF] rounded-md">
            {w.code}
          </span>
          <Tag color={w.isDefault ? "success" : "default"} className="rounded-full font-bold">
            {w.isDefault ? "Gudang Utama" : "Gudang"}
          </Tag>
        </div>

        <div className="flex items-start gap-2 mb-2">
          <Warehouse className="w-4 h-4 text-[#0066FF] shrink-0 mt-0.5" />
          <h3 className="font-bold text-[#0A0A0A] text-base">{w.name}</h3>
        </div>
      </div>

      <div className="pt-3 mt-3 border-t border-[#E2E2E2] flex items-center justify-end">
        <button
          onClick={() => onEdit(w)}
          className="p-1.5 hover:text-[#0066FF] hover:bg-[#F6F6F6] rounded-lg transition cursor-pointer"
          title="Edit Gudang"
        >
          <Edit className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
