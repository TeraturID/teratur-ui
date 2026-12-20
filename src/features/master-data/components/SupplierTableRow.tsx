import React from "react";
import { Edit, Phone, Trash2 } from "lucide-react";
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
    <tr className="hover:bg-[#F6F6F6]/80 transition">
      <td className="px-5 py-4">
        <div className="font-bold text-[#0A0A0A]">{s.name}</div>
        <div className="text-xs text-[#525252] mt-0.5">{s.notes}</div>
      </td>
      <td className="px-5 py-4">
        <div className="text-xs text-[#0066FF] font-mono flex items-center gap-1">
          <Phone className="w-3 h-3" /> {s.phone}
        </div>
      </td>
      <td className="px-5 py-4 text-xs text-[#525252]">{s.email}</td>
      <td className="px-5 py-4 text-center">
        <Tag color={s.status === "Aktif" ? "success" : "default"} className="rounded-full font-bold">
          {s.status}
        </Tag>
      </td>
      <td className="px-5 py-4 text-center">
        <div className="inline-flex items-center justify-center gap-1.5">
          <button
            onClick={() => onEdit(s)}
            className="p-1.5 text-[#525252] hover:text-[#0066FF] hover:bg-[#F6F6F6] rounded-lg transition cursor-pointer"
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
              className="p-1.5 text-[#525252] hover:text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer"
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
