import React from "react";
import { Edit, MapPin, Phone, Trash2 } from "lucide-react";
import { Popconfirm, Tag } from "antd";
import type { SupplierItem } from "@/features/master-data/types";

interface SupplierTableRowProps {
  supplier: SupplierItem;
  onEdit: (supplier: SupplierItem) => void;
  onDelete: (id: string, name: string) => void;
}

export const SupplierTableRow: React.FC<SupplierTableRowProps> = ({
  supplier: s,
  onEdit,
  onDelete,
}) => {
  return (
    <tr className="hover:bg-slate-50/80 transition">
      <td className="px-5 py-4">
        <div className="font-bold text-slate-900">{s.name}</div>
        <div className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
          <MapPin className="w-3 h-3" /> {s.address}
        </div>
      </td>
      <td className="px-5 py-4">
        <div className="text-xs font-semibold text-slate-800">{s.picName}</div>
        <div className="text-xs text-[#337DBC] font-mono flex items-center gap-1 mt-0.5">
          <Phone className="w-3 h-3" /> {s.phone}
        </div>
      </td>
      <td className="px-5 py-4">
        <Tag color="blue" className="rounded-full font-medium text-xs">
          {s.category}
        </Tag>
      </td>
      <td className="px-5 py-4 text-center">
        <span className="font-bold text-slate-800">{s.leadTimeDays} Hari</span>
      </td>
      <td className="px-5 py-4">
        <span className="text-xs font-medium text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md">
          {s.paymentTerms}
        </span>
      </td>
      <td className="px-5 py-4 text-center">
        <Tag color={s.status === "Aktif" ? "success" : "default"} className="rounded-full font-bold">
          {s.status}
        </Tag>
      </td>
      <td className="px-5 py-4 text-center">
        <div className="inline-flex items-center justify-center gap-1.5">
          <button
            onClick={() => onEdit(s)}
            className="p-1.5 text-slate-500 hover:text-[#337DBC] hover:bg-slate-100 rounded-lg transition cursor-pointer"
            title="Edit Data Supplier"
          >
            <Edit className="w-4 h-4" />
          </button>
          <Popconfirm
            title="Hapus Supplier?"
            description={`Hapus vendor "${s.name}"?`}
            onConfirm={() => onDelete(s.id, s.name)}
            okText="Hapus"
            cancelText="Batal"
            okButtonProps={{ danger: true }}
          >
            <button
              className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer"
              title="Hapus Supplier"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </Popconfirm>
        </div>
      </td>
    </tr>
  );
};
