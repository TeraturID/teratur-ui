import React from "react";
import { Table, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import {
  ArrowRight,
  Building2,
  Check,
  Clock,
  X,
} from "lucide-react";
import type { TransferItem } from "@/features/inventori/types";

interface TransferTableProps {
  transfers: TransferItem[];
  onReceive: (record: TransferItem) => void;
  onCancel: (record: TransferItem) => void;
}

export const TransferTable: React.FC<TransferTableProps> = ({
  transfers,
  onReceive,
  onCancel,
}) => {
  const transferColumns: ColumnsType<TransferItem> = [
    {
      title: "No. Transfer",
      dataIndex: "noTransfer",
      key: "noTransfer",
      render: (no: string, record: TransferItem) => (
        <div>
          <span className="font-mono font-bold text-xs text-[#337DBC]">
            {no}
          </span>
          <div className="text-[10px] text-[#94A3B8] flex items-center gap-1 mt-0.5">
            <Clock className="w-3 h-3 text-[#94A3B8]" /> {record.waktu}
          </div>
        </div>
      ),
    },
    {
      title: "Rute Transfer Gudang",
      key: "rute",
      render: (_: unknown, record: TransferItem) => (
        <div className="text-xs">
          <div className="flex items-center gap-1.5 text-[#1E293B] font-semibold">
            <Building2 className="w-3.5 h-3.5 text-[#94A3B8]" />{" "}
            {record.gudangAsal}
            <ArrowRight className="w-3.5 h-3.5 text-[#337DBC]" />
            <span className="text-[#337DBC]">{record.gudangTujuan}</span>
          </div>
        </div>
      ),
    },
    {
      title: "Barang & Jumlah",
      key: "barang",
      render: (_: unknown, record: TransferItem) => (
        <div className="text-xs">
          <div className="font-bold text-[#1E293B]">{record.namaBarang}</div>
          <div className="text-[#2E7D32] font-semibold">
            {record.jumlah} {record.satuan}
          </div>
        </div>
      ),
    },
    {
      title: "Petugas",
      dataIndex: "petugas",
      key: "petugas",
      render: (p: string) => (
        <span className="text-xs text-[#64748B]">{p}</span>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (st: TransferItem["status"]) => {
        const color =
          st === "Selesai"
            ? "success"
            : st === "Dalam Pengiriman"
            ? "processing"
            : "error";
        return (
          <Tag color={color} className="rounded-full font-bold">
            {st}
          </Tag>
        );
      },
    },
    {
      title: "Aksi Manajer",
      key: "aksi",
      render: (_: unknown, record: TransferItem) => (
        <div className="flex items-center gap-1.5">
          {record.status === "Dalam Pengiriman" ? (
            <>
              <button
                onClick={() => onReceive(record)}
                className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold text-xs rounded-lg flex items-center gap-1 transition cursor-pointer"
                title="Terima dan Selesaikan"
              >
                <Check className="w-3.5 h-3.5" /> Terima
              </button>
              <button
                onClick={() => onCancel(record)}
                className="px-2 py-1 bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold text-xs rounded-lg flex items-center gap-1 transition cursor-pointer"
                title="Batalkan Transfer"
              >
                <X className="w-3.5 h-3.5" /> Batal
              </button>
            </>
          ) : (
            <span className="text-xs text-slate-400 italic">
              Selesai diproses
            </span>
          )}
        </div>
      ),
    },
  ];

  return (
    <Table
      dataSource={transfers}
      columns={transferColumns}
      rowKey="id"
      pagination={{ pageSize: 8 }}
      scroll={{ x: 650 }}
    />
  );
};
