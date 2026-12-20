import React, { useState } from "react";
import { Modal, Radio, Button, Progress } from "antd";
import { Download, FileSpreadsheet, FileText } from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";
import { id as localeId } from "date-fns/locale";
import { getApiErrorMessage } from "@/shared/lib/apiResponse";
import { useExportSales } from "@/features/laporan/hooks/useReports";
import {
  buildExportDateRange,
  pollExportJob,
  type ExportRangeOption,
} from "@/features/laporan/utils/exportHelpers";
import type { OrderType, PaymentMethod } from "@/shared/types/api";

interface ExportReportModalProps {
  open: boolean;
  onClose: () => void;
  reportTitle: string;
  defaultFormat?: "xlsx" | "pdf";
  totalRows: number;
  filters?: {
    search?: string;
    paymentMethod?: PaymentMethod;
    orderType?: OrderType;
  };
}

export const ExportReportModal: React.FC<ExportReportModalProps> = ({
  open,
  onClose,
  reportTitle,
  defaultFormat = "xlsx",
  totalRows,
  filters,
}) => {
  const [fileFormat, setFileFormat] = useState<"xlsx" | "pdf">(defaultFormat);
  const [range, setRange] = useState<ExportRangeOption>("month");
  const [isExporting, setIsExporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const exportSales = useExportSales();

  const monthLabel = format(new Date(), "MMMM yyyy", { locale: localeId });

  const handleStartExport = async () => {
    setIsExporting(true);
    setProgress(20);
    try {
      const created = await exportSales.mutateAsync({
        format: fileFormat,
        search: filters?.search,
        paymentMethod: filters?.paymentMethod,
        orderType: filters?.orderType,
        ...buildExportDateRange(range),
      });
      setProgress(50);
      const job = await pollExportJob(created.jobId, setProgress);
      setProgress(100);

      if (job.status === "failed") {
        toast.error("Gagal membuat file ekspor. Silakan coba lagi.");
      } else if (job.status === "done" && job.downloadUrl) {
        window.open(job.downloadUrl, "_blank", "noopener,noreferrer");
        toast.success(
          `File ${reportTitle} (${fileFormat.toUpperCase()}) berhasil dibuat.`,
        );
      } else {
        toast.info(
          "Permintaan ekspor diproses, tetapi berkas unduhan belum tersedia dari server.",
        );
      }
      onClose();
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Gagal mengekspor laporan."));
    } finally {
      setIsExporting(false);
      setProgress(0);
    }
  };

  return (
    <Modal
      title={
        <div className="flex items-center gap-2">
          <Download className="w-5 h-5 text-[#0066FF]" />
          <span>Ekspor Dokumen: {reportTitle}</span>
        </div>
      }
      open={open}
      onCancel={() => !isExporting && onClose()}
      footer={null}
      destroyOnClose
    >
      <div className="space-y-4 pt-2">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#525252] mb-2">
            Pilih Format File
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setFileFormat("xlsx")}
              className={`p-3 rounded-xl border text-center transition cursor-pointer flex flex-col items-center gap-1 ${
                fileFormat === "xlsx"
                  ? "border-[#1D7F0E] bg-[#ECFAE9]/50 text-[#1D7F0E] font-bold shadow-xs"
                  : "border-[#E2E2E2] text-[#525252] hover:bg-[#F6F6F6]"
              }`}
            >
              <FileSpreadsheet className="w-5 h-5 text-[#1D7F0E]" />
              <span className="text-xs">Excel (.xlsx)</span>
            </button>

            <button
              type="button"
              onClick={() => setFileFormat("pdf")}
              className={`p-3 rounded-xl border text-center transition cursor-pointer flex flex-col items-center gap-1 ${
                fileFormat === "pdf"
                  ? "border-[#DC2626] bg-rose-50/50 text-[#DC2626] font-bold shadow-xs"
                  : "border-[#E2E2E2] text-[#525252] hover:bg-[#F6F6F6]"
              }`}
            >
              <FileText className="w-5 h-5 text-[#DC2626]" />
              <span className="text-xs">PDF (.pdf)</span>
            </button>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#525252] mb-2">
            Rentang Periode Laporan
          </label>
          <Radio.Group
            value={range}
            onChange={(e) => setRange(e.target.value)}
            className="flex flex-wrap gap-2"
          >
            <Radio.Button value="today">Hari Ini</Radio.Button>
            <Radio.Button value="week">7 Hari Terakhir</Radio.Button>
            <Radio.Button value="month">Bulan Ini ({monthLabel})</Radio.Button>
            <Radio.Button value="all">Semua Data</Radio.Button>
          </Radio.Group>
        </div>

        <div className="bg-[#F6F6F6] p-3 rounded-xl border border-[#E2E2E2]/80">
          <div className="text-[11px] text-[#525252]">
            Data pada filter aktif saat ini: {totalRows} baris transaksi. Filter
            pencarian dan metode pembayaran yang aktif akan disertakan pada
            permintaan ekspor.
          </div>
        </div>

        {isExporting && (
          <div className="space-y-1.5 py-2">
            <div className="flex justify-between text-xs text-[#525252] font-medium">
              <span>Memproses permintaan ekspor...</span>
              <span>{progress}%</span>
            </div>
            <Progress
              percent={progress}
              showInfo={false}
              strokeColor="#0066FF"
            />
          </div>
        )}

        <div className="flex justify-end gap-2 pt-3 border-t border-[#E2E2E2]">
          <Button onClick={onClose} disabled={isExporting}>
            Batal
          </Button>
          <Button
            type="primary"
            onClick={handleStartExport}
            loading={isExporting}
            icon={<Download className="w-4 h-4" />}
            style={{ backgroundColor: "#0066FF", borderColor: "#0066FF" }}
          >
            Download Laporan ({fileFormat.toUpperCase()})
          </Button>
        </div>
      </div>
    </Modal>
  );
};
