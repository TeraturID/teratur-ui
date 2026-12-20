import React from "react";
import { DatePicker, Dropdown, Button, type MenuProps } from "antd";
import type { Dayjs } from "dayjs";
import { Receipt, Download } from "lucide-react";

interface LaporanTransaksiHeaderProps {
  exportMenuItems: MenuProps["items"];
  dateRange: [Dayjs | null, Dayjs | null] | null;
  onDateRangeChange: (range: [Dayjs | null, Dayjs | null] | null) => void;
}

export const LaporanTransaksiHeader: React.FC<LaporanTransaksiHeaderProps> = ({
  exportMenuItems,
  dateRange,
  onDateRangeChange,
}) => (
  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-[#E2E2E2] shadow-sm">
    <div>
      <div className="flex items-center gap-2">
        <div className="p-2 bg-[#EBF3FF] text-[#0066FF] rounded-xl">
          <Receipt className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-xl font-extrabold text-[#0A0A0A]">
            Laporan Transaksi Penjualan
          </h1>
          <p className="text-xs text-[#525252]">
            Analisis detail pendapatan harian, metode pembayaran, kasir, dan
            riwayat struk penjualan
          </p>
        </div>
      </div>
    </div>

    <div className="flex items-center gap-2">
      <DatePicker.RangePicker
        className="rounded-xl border-[#E2E2E2]"
        placeholder={["Tgl Mulai", "Tgl Akhir"]}
        value={dateRange}
        onChange={(values) =>
          onDateRangeChange(
            values as [Dayjs | null, Dayjs | null] | null,
          )
        }
      />
      <Dropdown menu={{ items: exportMenuItems }} placement="bottomRight">
        <Button
          icon={<Download className="w-4 h-4 text-[#0066FF]" />}
          className="rounded-xl font-bold border-[#E2E2E2] text-[#0066FF] hover:bg-[#EBF3FF]"
        >
          Export
        </Button>
      </Dropdown>
    </div>
  </div>
);
