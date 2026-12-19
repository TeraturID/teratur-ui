import React from "react";
import { Table, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import type { WasteItem } from "@/features/inventori/types";

interface WasteTableProps {
  wastes: WasteItem[];
}

export const WasteTable: React.FC<WasteTableProps> = ({ wastes }) => {
  const wasteColumns: ColumnsType<WasteItem> = [
    {
      title: "Barang & Tanggal",
      dataIndex: "namaBarang",
      key: "namaBarang",
      render: (nama: string, record: WasteItem) => (
        <div>
          <div className="font-bold text-xs text-[#1E293B]">{nama}</div>
          <div className="text-[10px] text-[#94A3B8]">{record.tanggal}</div>
        </div>
      ),
    },
    {
      title: "Jumlah Terbuang",
      key: "jumlah",
      render: (_: unknown, record: WasteItem) => (
        <span className="text-xs font-bold text-[#DC2626]">
          {record.jumlah} {record.satuan}
        </span>
      ),
    },
    {
      title: "Alasan Waste",
      dataIndex: "alasan",
      key: "alasan",
      render: (alasan: string) => (
        <Tag color="volcano" className="rounded-full font-medium text-[11px]">
          {alasan}
        </Tag>
      ),
    },
    {
      title: "Estimasi Kerugian",
      dataIndex: "kerugianRp",
      key: "kerugianRp",
      render: (val: number) => (
        <span className="text-xs font-extrabold text-[#1E293B]">
          Rp {val.toLocaleString("id-ID")}
        </span>
      ),
    },
    {
      title: "Petugas Input",
      dataIndex: "petugas",
      key: "petugas",
      render: (p: string) => (
        <span className="text-xs text-[#64748B]">{p}</span>
      ),
    },
  ];

  return (
    <Table
      dataSource={wastes}
      columns={wasteColumns}
      rowKey="id"
      pagination={{ pageSize: 8 }}
      scroll={{ x: 650 }}
    />
  );
};
