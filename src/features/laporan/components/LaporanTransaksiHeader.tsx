import React from "react";
import { DatePicker, Dropdown, Button, type MenuProps } from "antd";
import { Receipt, Download } from "lucide-react";

interface LaporanTransaksiHeaderProps {
  exportMenuItems: MenuProps["items"];
}

export const LaporanTransaksiHeader: React.FC<LaporanTransaksiHeaderProps> = ({
  exportMenuItems,
}) => (
  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-[#E9EDF3] shadow-sm">
    <div>
      <div className="flex items-center gap-2">
        <div className="p-2 bg-[#EFF6FF] text-[#337DBC] rounded-xl">
          <Receipt className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-xl font-extrabold text-[#1E293B]">
            Laporan Transaksi Penjualan
          </h1>
          <p className="text-xs text-[#64748B]">
            Analisis detail pendapatan harian, metode pembayaran, kasir, dan
            riwayat struk penjualan
          </p>
        </div>
      </div>
    </div>

    <div className="flex items-center gap-2">
      <DatePicker.RangePicker
        className="rounded-xl border-[#E9EDF3]"
        placeholder={["Tgl Mulai", "Tgl Akhir"]}
      />
      <Dropdown menu={{ items: exportMenuItems }} placement="bottomRight">
        <Button
          icon={<Download className="w-4 h-4 text-[#337DBC]" />}
          className="rounded-xl font-bold border-[#E9EDF3] text-[#337DBC] hover:bg-[#EFF6FF]"
        >
          Export
        </Button>
      </Dropdown>
    </div>
  </div>
);
