import React from "react";
import { MessageSquare, Printer, Receipt, X } from "lucide-react";
import { toast } from "sonner";
import { formatRupiah } from "@/features/karyawan/utils/format";
import { formatPayrollPeriod } from "@/features/karyawan/utils/payrollHelpers";
import { printPayrollSlip } from "@/features/karyawan/utils/slipPrinter";
import type { PayrollStub } from "@/shared/types/api";
import type { Staff } from "@/features/karyawan/types";

interface SlipModalProps {
  staff: Staff | null;
  payroll: PayrollStub | null;
  onClose: () => void;
}

const getWaLink = (phone: string, message: string) => {
  if (!phone || phone === "-") return null;
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 8) return null;
  const normalized = digits.startsWith("0") ? `62${digits.slice(1)}` : digits;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
};

export const SlipModal: React.FC<SlipModalProps> = ({
  staff,
  payroll,
  onClose,
}) => {
  if (!staff) return null;

  const period = payroll
    ? formatPayrollPeriod(payroll.periodStart, payroll.periodEnd)
    : null;
  const waLink = payroll
    ? getWaLink(
        staff.phone,
        `Halo ${staff.name}, berikut adalah rincian slip gaji periode ${period} dari TERATUR.`,
      )
    : null;

  const handlePrint = () => {
    if (!payroll) return;
    const ok = printPayrollSlip(staff, payroll);
    if (!ok) {
      toast.error("Popup cetak diblokir browser. Izinkan popup lalu coba lagi.");
    }
  };

  return (
    <div className="motion-modal-overlay fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/50 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden border border-[#E2E2E2] motion-modal-panel">
        <div className="p-5 border-b border-[#E2E2E2] flex items-center justify-between bg-[#F6F6F6]/50">
          <div className="flex items-center gap-2">
            <Receipt className="w-5 h-5 text-[#0066FF]" />
            <h3 className="font-bold text-[#0A0A0A] text-base">
              Slip Gaji Karyawan TERATUR
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#525252] hover:bg-[#E2E2E2] hover:text-[#525252] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4 text-xs sm:text-sm">
          <div className="text-center pb-3 border-b border-dashed border-[#E2E2E2]">
            <h4 className="font-extrabold text-base text-[#0A0A0A]">
              {staff.name}
            </h4>
            <p className="text-xs text-[#525252]">
              {staff.role} • {staff.id}
            </p>
            {period && (
              <span className="text-[10px] text-[#525252]">
                Periode: {period}
              </span>
            )}
          </div>

          {!payroll ? (
            <div className="p-4 rounded-xl bg-[#F6F6F6] border border-[#E2E2E2] text-center text-xs text-[#525252]">
              Belum ada data payroll tercatat untuk staf ini. Catat payroll
              terlebih dahulu di tab Payroll & Insentif.
            </div>
          ) : (
            <>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-[#E2E2E2]">
                  <span className="text-[#525252]">Gaji Pokok:</span>
                  <span className="font-bold text-[#0A0A0A]">
                    {formatRupiah(payroll.baseSalaryIdr)}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#E2E2E2]">
                  <span className="text-[#525252]">Bonus:</span>
                  <span className="font-bold text-[#1D7F0E]">
                    +{formatRupiah(payroll.bonusIdr)}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#E2E2E2]">
                  <span className="text-[#525252]">Potongan:</span>
                  <span className="font-bold text-[#525252]">
                    -{formatRupiah(payroll.deductionsIdr)}
                  </span>
                </div>
                {payroll.notes && (
                  <p className="text-[11px] text-[#525252] italic bg-amber-50/50 p-2 rounded-lg border border-amber-100/60">
                    "{payroll.notes}"
                  </p>
                )}
                <div className="flex justify-between py-2 bg-[#F6F6F6] p-2.5 rounded-xl font-black text-sm text-[#0A0A0A]">
                  <span>Gaji Bersih Diterima (THP):</span>
                  <span className="text-[#0066FF]">
                    {formatRupiah(payroll.totalNetIdr)}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-[#E2E2E2] flex items-center justify-between gap-2">
                {waLink ? (
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-2 bg-[#48C92B] hover:bg-[#1D7F0E] text-[#0A0A0A] hover:text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
                  >
                    <MessageSquare className="w-3.5 h-3.5" /> Kirim via WhatsApp
                  </a>
                ) : (
                  <span />
                )}

                <button
                  onClick={handlePrint}
                  className="px-3.5 py-2 bg-[#0066FF] hover:bg-[#0052CC] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" /> Cetak Slip
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
