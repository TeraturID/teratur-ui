import React from "react";
import { Table, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import { Check } from "lucide-react";
import type { StockOpnameItem } from "@/features/inventori/types";

interface OpnameTableProps {
  opnames: StockOpnameItem[];
  onApprove: (record: StockOpnameItem) => void;
  onReaudit: (record: StockOpnameItem) => void;
}

export const OpnameTable: React.FC<OpnameTableProps> = ({
  opnames,
  onApprove,
  onReaudit,
}) => {
  const opnameColumns: ColumnsType<StockOpnameItem> = [
    {
      title: "Barang & Kode",
      dataIndex: "namaBarang",
      key: "namaBarang",
      render: (nama: string, record: StockOpnameItem) => (
        <div>
          <div className="font-bold text-xs text-[#0A0A0A]">{nama}</div>
          <div className="text-[10px] text-[#525252] font-mono">
            {record.kodeBarang} • {record.tanggal}
          </div>
        </div>
      ),
    },
    {
      title: "Stok Sistem vs Fisik",
      key: "stok",
      render: (_: unknown, record: StockOpnameItem) => (
        <div className="text-xs space-y-0.5">
          <div className="text-[#525252]">
            Sistem:{" "}
            <span className="font-semibold">
              {record.stokSistem} {record.satuan}
            </span>
          </div>
          <div className="text-[#0A0A0A]">
            Fisik:{" "}
            <span className="font-bold">
              {record.stokFisik} {record.satuan}
            </span>
          </div>
        </div>
      ),
    },
    {
      title: "Selisih Stok",
      dataIndex: "selisih",
      key: "selisih",
      render: (s: number, record: StockOpnameItem) => {
        const isMinus = s < 0;
        return (
          <span
            className={`text-xs font-black px-2 py-0.5 rounded-md ${
              isMinus
                ? "bg-red-50 text-red-600"
                : "bg-[#ECFAE9] text-[#1D7F0E]"
            }`}
          >
            {s > 0 ? `+${s}` : s} {record.satuan}
          </span>
        );
      },
    },
    {
      title: "Keterangan",
      dataIndex: "keterangan",
      key: "keterangan",
      render: (k: string) => (
        <span className="text-xs text-[#525252] italic">{k}</span>
      ),
    },
    {
      title: "Status Review",
      dataIndex: "status",
      key: "status",
      render: (st: StockOpnameItem["status"]) => (
        <Tag
          color={
            st === "Disetujui" ? "success" : st === "Ditolak" ? "error" : "warning"
          }
          className="rounded-full font-bold"
        >
          {st}
        </Tag>
      ),
    },
    {
      title: "Aksi Approval",
      key: "aksi",
      render: (_: unknown, record: StockOpnameItem) => (
        <div className="flex items-center gap-1.5">
          {record.status === "Pending Review" ? (
            <>
              <button
                onClick={() => onApprove(record)}
                className="px-2.5 py-1 bg-[#ECFAE9] hover:bg-[#ECFAE9] text-[#1D7F0E] font-bold text-xs rounded-lg flex items-center gap-1 transition cursor-pointer"
                title="Setujui Selisih Opname"
              >
                <Check className="w-3.5 h-3.5" /> Setujui
              </button>
              <button
                onClick={() => onReaudit(record)}
                className="px-2 py-1 bg-[#F6F6F6] hover:bg-[#E2E2E2] text-[#525252] font-bold text-xs rounded-lg flex items-center gap-1 transition cursor-pointer"
                title="Re-audit"
              >
                Ulang
              </button>
            </>
          ) : (
            <span
              className={`text-xs font-semibold flex items-center gap-1 ${
                record.status === "Disetujui" ? "text-[#1D7F0E]" : "text-[#DC2626]"
              }`}
            >
              <Check className="w-3.5 h-3.5" /> {record.status}
            </span>
          )}
        </div>
      ),
    },
  ];

  return (
    <Table
      dataSource={opnames}
      columns={opnameColumns}
      rowKey="id"
      pagination={{ pageSize: 8 }}
      scroll={{ x: 650 }}
    />
  );
};
