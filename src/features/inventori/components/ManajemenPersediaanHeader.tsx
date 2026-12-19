import React from "react";
import { Boxes, Download, FileSpreadsheet, FileText, Plus } from "lucide-react";
import { Button, Dropdown, type MenuProps } from "antd";
import type { PersediaanTab } from "@/features/inventori/types";

interface ManajemenPersediaanHeaderProps {
  activeTab: PersediaanTab;
  onOpenTransfer: () => void;
  onOpenOpname: () => void;
  onOpenWaste: () => void;
}

export const ManajemenPersediaanHeader: React.FC<
  ManajemenPersediaanHeaderProps
> = ({ activeTab, onOpenTransfer, onOpenOpname, onOpenWaste }) => {
  const exportMenuItems: MenuProps["items"] = [
    {
      key: "excel",
      icon: <FileSpreadsheet className="w-4 h-4 text-[#2E7D32]" />,
      label: "Export Excel (.xlsx)",
    },
    {
      key: "pdf",
      icon: <FileText className="w-4 h-4 text-[#DC2626]" />,
      label: "Export PDF (.pdf)",
    },
  ];

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-[#E9EDF3] shadow-sm">
      <div className="flex items-center gap-2">
        <div className="p-2 bg-[#E8F5E9] text-[#2E7D32] rounded-xl">
          <Boxes className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-xl font-extrabold text-[#1E293B]">
            Manajemen Persediaan Barang
          </h1>
          <p className="text-xs text-[#64748B]">
            Kelola transfer barang antar gudang, stock opname selisih, dan catat
            barang terbuang (waste)
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Dropdown menu={{ items: exportMenuItems }} placement="bottomRight">
          <Button
            icon={<Download className="w-4 h-4 text-[#337DBC]" />}
            className="rounded-xl font-bold text-[#337DBC] border-[#E9EDF3]"
          >
            Export
          </Button>
        </Dropdown>

        {activeTab === "transfer" && (
          <Button
            type="primary"
            icon={<Plus className="w-4 h-4" />}
            style={{ backgroundColor: "#337DBC", borderColor: "#337DBC" }}
            className="rounded-xl font-bold"
            onClick={onOpenTransfer}
          >
            Transfer Barang
          </Button>
        )}

        {activeTab === "opname" && (
          <Button
            type="primary"
            icon={<Plus className="w-4 h-4" />}
            style={{ backgroundColor: "#84C163", borderColor: "#84C163" }}
            className="rounded-xl font-bold"
            onClick={onOpenOpname}
          >
            Input Stock Opname
          </Button>
        )}

        {activeTab === "waste" && (
          <Button
            type="primary"
            danger
            icon={<Plus className="w-4 h-4" />}
            className="rounded-xl font-bold"
            onClick={onOpenWaste}
          >
            Catat Waste / Rusak
          </Button>
        )}
      </div>
    </div>
  );
};
