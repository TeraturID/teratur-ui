import React from "react";
import { Download } from "lucide-react";
import { Tag } from "antd";
import { formatRupiah } from "@/shared/lib/rupiah";
import type { InvoiceRecord } from "@/features/billing/types";

interface InvoiceHistoryTableProps {
  invoices: InvoiceRecord[];
  onDownload: (invoiceNo: string) => void;
}

export const InvoiceHistoryTable: React.FC<InvoiceHistoryTableProps> = ({
  invoices,
  onDownload,
}) => (
  <div className="bg-white rounded-2xl border border-[#E2E2E2]/80 shadow-xs overflow-hidden">
    <div className="p-5 border-b border-[#E2E2E2] flex items-center justify-between">
      <div>
        <h3 className="font-bold text-[#0A0A0A] text-base">
          Riwayat Faktur & Pembayaran
        </h3>
        <p className="text-xs text-[#525252]">
          Unduh bukti invoice resmi untuk keperluan pembukuan pajak.
        </p>
      </div>
    </div>

    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm text-[#525252]">
        <thead className="bg-[#F6F6F6] border-b border-[#E2E2E2]/80 text-xs font-bold text-[#525252] uppercase tracking-wider">
          <tr>
            <th className="px-5 py-3.5">Nomor Invoice</th>
            <th className="px-5 py-3.5">Tanggal</th>
            <th className="px-5 py-3.5">Deskripsi Paket</th>
            <th className="px-5 py-3.5">Metode Bayar</th>
            <th className="px-5 py-3.5 text-right">Nominal</th>
            <th className="px-5 py-3.5 text-center">Status</th>
            <th className="px-5 py-3.5 text-center">Faktur</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E2E2E2]">
          {invoices.map((inv) => (
            <tr key={inv.id} className="hover:bg-[#F6F6F6]/80 transition">
              <td className="px-5 py-4 font-mono font-bold text-xs text-[#0066FF]">
                {inv.invoiceNo}
              </td>
              <td className="px-5 py-4 text-xs text-[#525252]">{inv.date}</td>
              <td className="px-5 py-4 text-xs font-semibold text-[#0A0A0A]">
                {inv.planName}
              </td>
              <td className="px-5 py-4 text-xs text-[#525252]">
                {inv.paymentMethod}
              </td>
              <td className="px-5 py-4 text-right font-bold text-[#0A0A0A]">
                {formatRupiah(inv.amount)}
              </td>
              <td className="px-5 py-4 text-center">
                <Tag color="success" className="rounded-full font-bold">
                  {inv.status}
                </Tag>
              </td>
              <td className="px-5 py-4 text-center">
                <button
                  onClick={() => onDownload(inv.invoiceNo)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#0066FF] hover:underline cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" /> PDF
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);
