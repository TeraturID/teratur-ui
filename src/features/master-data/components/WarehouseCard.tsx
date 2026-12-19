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
    <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between hover:shadow-md transition">
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="font-mono text-xs font-bold px-2 py-0.5 bg-slate-100 text-[#337DBC] rounded-md">
            {w.code}
          </span>
          <Tag color={w.status === "Aktif" ? "success" : "warning"} className="rounded-full font-bold">
            {w.status}
          </Tag>
        </div>

        <h3 className="font-bold text-slate-900 text-base mb-1">{w.name}</h3>
        <div className="text-xs text-slate-500 flex items-center gap-1 mb-3">
          <MapPin className="w-3.5 h-3.5 text-slate-400" /> {w.location}
        </div>

        {w.temperature && (
          <div className="flex items-center gap-1.5 text-xs text-slate-600 bg-slate-50 p-2 rounded-xl mb-3">
            <Thermometer className="w-4 h-4 text-blue-500" />
            <span>{w.temperature}</span>
          </div>
        )}

        {/* Capacity Progress */}
        <div className="space-y-1 mb-4">
          <div className="flex justify-between text-xs">
            <span className="text-slate-500 font-medium">Kapasitas Terpakai</span>
            <span className="font-bold text-slate-800">{w.capacityUsedPercent}%</span>
          </div>
          <Progress
            percent={w.capacityUsedPercent}
            showInfo={false}
            strokeColor={w.capacityUsedPercent > 80 ? "#DC2626" : "#84C163"}
          />
        </div>
      </div>

      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
        <div className="flex items-center gap-1">
          <User className="w-3.5 h-3.5" />
          <span className="font-medium text-slate-700">{w.picName}</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => onEdit(w)}
            className="p-1 hover:text-[#337DBC] rounded transition cursor-pointer"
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
