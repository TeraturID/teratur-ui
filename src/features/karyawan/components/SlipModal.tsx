import React from "react";
import { MessageSquare, Printer, Receipt, X } from "lucide-react";
import { toast } from "sonner";
import { formatRupiah } from "@/features/karyawan/utils/format";
import type { Staff } from "@/features/karyawan/types";

interface SlipModalProps {
  staff: Staff | null;
  onClose: () => void;
}

export const SlipModal: React.FC<SlipModalProps> = ({ staff, onClose }) => {
  if (!staff) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-2">
            <Receipt className="w-5 h-5 text-[#337DBC]" />
            <h3 className="font-bold text-slate-900 text-base">
              Slip Gaji Karyawan TERATUR
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4 text-xs sm:text-sm">
          <div className="text-center pb-3 border-b border-dashed border-slate-200">
            <h4 className="font-extrabold text-base text-slate-900">
              {staff.name}
            </h4>
            <p className="text-xs text-slate-500">
              {staff.role} • {staff.id}
            </p>
            <span className="text-[10px] text-slate-400">
              Periode: Agustus 2024
            </span>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-500">Gaji Pokok:</span>
              <span className="font-bold text-slate-900">
                {formatRupiah(staff.baseSalary)}
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-500">
                Tunjangan Kehadiran & Posisi:
              </span>
              <span className="font-bold text-slate-900">
                +{formatRupiah(staff.allowance)}
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-500">
                Bonus Insentif Penjualan:
              </span>
              <span className="font-bold text-emerald-600">
                +{formatRupiah(Math.round(staff.totalSalesHandled * 0.015))}
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-500">
                Potongan Kasbon / Denda:
              </span>
              <span className="font-bold text-slate-400">Rp 0</span>
            </div>
            <div className="flex justify-between py-2 bg-slate-50 p-2.5 rounded-xl font-black text-sm text-slate-900">
              <span>Gaji Bersih Diterima (THP):</span>
              <span className="text-[#337DBC]">
                {formatRupiah(
                  staff.baseSalary +
                    staff.allowance +
                    Math.round(staff.totalSalesHandled * 0.015),
                )}
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
            <a
              href={`https://wa.me/62${staff.phone.replace(/^0/, "")}?text=${encodeURIComponent(
                `Halo ${staff.name}, berikut adalah rincian slip gaji periode Agustus 2024 dari TERATUR.`,
              )}`}
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
            >
              <MessageSquare className="w-3.5 h-3.5" /> Kirim via WhatsApp
            </a>

            <button
              onClick={() => {
                toast.success(`Slip gaji ${staff.name} berhasil dicetak!`);
                onClose();
              }}
              className="px-3.5 py-2 bg-[#337DBC] hover:bg-[#28669b] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" /> Cetak Slip
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
