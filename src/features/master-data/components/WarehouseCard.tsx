import React from "react";
import { Edit, MapPin, Thermometer, Trash2, User } from "lucide-react";
import { Popconfirm, Progress, Tag } from "antd";
import type { WarehouseItem } from "@/features/master-data/types";

interface WarehouseCardProps {
  warehouse: WarehouseItem;
  onEdit: (warehouse: WarehouseItem) => void;
  onDelete: (id: string, name: string) => void;
}

export const WarehouseCard: React.FC<WarehouseCardProps> = ({
  warehouse: w,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="bg-white p-5 rounded-2xl border border-[#E2E2E2]/80 shadow-xs flex flex-col justify-between hover:shadow-md transition">
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#F6F6F6] text-[#0066FF] rounded-md">
            {w.code}
          </span>
          <Tag color={w.status === "Aktif" ? "success" : "warning"} className="rounded-full font-bold">
            {w.status}
          </Tag>
        </div>

        <h3 className="font-bold text-[#0A0A0A] text-base mb-1">{w.name}</h3>
        <div className="text-xs text-[#525252] flex items-center gap-1 mb-3">
          <MapPin className="w-3.5 h-3.5 text-[#525252]" /> {w.location}
        </div>

        {w.temperature && (
          <div className="flex items-center gap-1.5 text-xs text-[#525252] bg-[#F6F6F6] p-2 rounded-xl mb-3">
            <Thermometer className="w-4 h-4 text-[#0066FF]" />
            <span>{w.temperature}</span>
          </div>
        )}

        {/* Capacity Progress */}
        <div className="space-y-1 mb-4">
          <div className="flex justify-between text-xs">
            <span className="text-[#525252] font-medium">Kapasitas Terpakai</span>
            <span className="font-bold text-[#0A0A0A]">{w.capacityUsedPercent}%</span>
          </div>
          <Progress
            percent={w.capacityUsedPercent}
            showInfo={false}
            strokeColor={w.capacityUsedPercent > 80 ? "#DC2626" : "#48C92B"}
          />
        </div>
      </div>

      <div className="pt-3 border-t border-[#E2E2E2] flex items-center justify-between text-xs text-[#525252]">
        <div className="flex items-center gap-1">
          <User className="w-3.5 h-3.5" />
          <span className="font-medium text-[#525252]">{w.picName}</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => onEdit(w)}
            className="p-1 hover:text-[#0066FF] rounded transition cursor-pointer"
          >
            <Edit className="w-3.5 h-3.5" />
          </button>
          <Popconfirm
            title="Hapus Gudang?"
            description={`Hapus lokasi ${w.name}?`}
            onConfirm={() => onDelete(w.id, w.name)}
            okText="Hapus"
            cancelText="Batal"
            okButtonProps={{ danger: true }}
          >
            <button className="p-1 hover:text-rose-600 rounded transition cursor-pointer">
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </Popconfirm>
        </div>
      </div>
    </div>
  );
};
