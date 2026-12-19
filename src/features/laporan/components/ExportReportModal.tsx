import React, { useEffect, useRef, useState } from "react";
import { Modal, Radio, Checkbox, Button, Progress } from "antd";
import { Download, FileSpreadsheet, FileText } from "lucide-react";
import { toast } from "sonner";

interface ExportReportModalProps {
  open: boolean;
  onClose: () => void;
  reportTitle: string;
  defaultFormat?: "xlsx" | "csv" | "pdf";
  totalRows: number;
}

const useExportProgress = (
  format: "xlsx" | "csv" | "pdf",
  reportTitle: string,
  onClose: () => void,
) => {
  const [isExporting, setIsExporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const timersRef = useRef<number[]>([]);

  useEffect(
    () => () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    },
    [],
  );

  const handleStartExport = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setIsExporting(true);
    setProgress(15);

    const timer1 = window.setTimeout(() => setProgress(60), 400);
    const timer2 = window.setTimeout(() => setProgress(100), 900);
    const timer3 = window.setTimeout(() => {
      setIsExporting(false);
      setProgress(0);
      onClose();
      toast.success(
        `File ${reportTitle} (${format.toUpperCase()}) berhasil digenerate dan diunduh!`,
      );
    }, 1200);
    timersRef.current.push(timer1, timer2, timer3);
  };

  return { isExporting, progress, handleStartExport };
};

export const ExportReportModal: React.FC<ExportReportModalProps> = ({
  open,
  onClose,
  reportTitle,
  defaultFormat = "xlsx",
  totalRows,
}) => {
  const [format, setFormat] = useState<"xlsx" | "csv" | "pdf">(defaultFormat);
  const [range, setRange] = useState<"today" | "week" | "month" | "all">("month");
  const [includeDetails, setIncludeDetails] = useState(true);
  const { isExporting, progress, handleStartExport } = useExportProgress(
    format,
    reportTitle,
    onClose,
  );

  return (
    <Modal
      title={
        <div className="flex items-center gap-2">
          <Download className="w-5 h-5 text-[#337DBC]" />
          <span>Ekspor Dokumen: {reportTitle}</span>
        </div>
      }
      open={open}
      onCancel={() => !isExporting && onClose()}
      footer={null}
      destroyOnClose
    >
      <div className="space-y-4 pt-2">
        {/* Format Selection */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            Pilih Format File
          </label>
          <div className="grid grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => setFormat("xlsx")}
              className={`p-3 rounded-xl border text-center transition cursor-pointer flex flex-col items-center gap-1 ${
                format === "xlsx"
                  ? "border-[#2E7D32] bg-emerald-50/50 text-[#2E7D32] font-bold shadow-xs"
                  : "border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              <FileSpreadsheet className="w-5 h-5 text-[#2E7D32]" />
              <span className="text-xs">Excel (.xlsx)</span>
            </button>

            <button
              type="button"
              onClick={() => setFormat("csv")}
              className={`p-3 rounded-xl border text-center transition cursor-pointer flex flex-col items-center gap-1 ${
                format === "csv"
                  ? "border-[#337DBC] bg-blue-50/50 text-[#337DBC] font-bold shadow-xs"
                  : "border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              <FileSpreadsheet className="w-5 h-5 text-[#337DBC]" />
              <span className="text-xs">CSV (.csv)</span>
            </button>

            <button
              type="button"
              onClick={() => setFormat("pdf")}
              className={`p-3 rounded-xl border text-center transition cursor-pointer flex flex-col items-center gap-1 ${
                format === "pdf"
                  ? "border-[#DC2626] bg-rose-50/50 text-[#DC2626] font-bold shadow-xs"
                  : "border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              <FileText className="w-5 h-5 text-[#DC2626]" />
              <span className="text-xs">PDF (.pdf)</span>
            </button>
          </div>
        </div>

        {/* Rentang Waktu */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            Rentang Periode Laporan
          </label>
          <Radio.Group
            value={range}
            onChange={(e) => setRange(e.target.value)}
            className="flex flex-wrap gap-2"
          >
            <Radio.Button value="today">Hari Ini</Radio.Button>
            <Radio.Button value="week">7 Hari Terakhir</Radio.Button>
            <Radio.Button value="month">Bulan Ini (Agustus 2026)</Radio.Button>
            <Radio.Button value="all">Semua Data</Radio.Button>
          </Radio.Group>
        </div>

        {/* Options */}
        <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/80 space-y-2">
          <Checkbox
            checked={includeDetails}
            onChange={(e) => setIncludeDetails(e.target.checked)}
          >
            <span className="text-xs text-slate-700 font-medium">
              Sertakan rincian item transaksi & rekapitulasi pembayaran
            </span>
          </Checkbox>
          <div className="text-[11px] text-slate-400 pl-6">
            Estimasi data yang akan diekspor: ~{totalRows} baris transaksi.
          </div>
        </div>

        {/* Export Progress Bar */}
        {isExporting && (
          <div className="space-y-1.5 py-2">
            <div className="flex justify-between text-xs text-slate-600 font-medium">
              <span>Menyiapkan file...</span>
              <span>{progress}%</span>
            </div>
            <Progress percent={progress} showInfo={false} strokeColor="#337DBC" />
          </div>
        )}

        {/* Footer Actions */}
        <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
          <Button onClick={onClose} disabled={isExporting}>
            Batal
          </Button>
          <Button
            type="primary"
            onClick={handleStartExport}
            loading={isExporting}
            icon={<Download className="w-4 h-4" />}
            style={{ backgroundColor: "#337DBC", borderColor: "#337DBC" }}
          >
            Download Laporan ({format.toUpperCase()})
          </Button>
        </div>
      </div>
    </Modal>
  );
};
