import React, { type Dispatch, type FormEvent, type SetStateAction } from "react";
import { Clock, X } from "lucide-react";
import type { HandoverForm, Staff } from "@/features/karyawan/types";

interface ShiftHandoverModalProps {
  open: boolean;
  handoverForm: HandoverForm;
  setHandoverForm: Dispatch<SetStateAction<HandoverForm>>;
  staffs: Staff[];
  onSubmit: (e: FormEvent) => void;
  onClose: () => void;
}

const HandoverCashSummary: React.FC = () => (
  <div className="p-3 bg-[#EBF3FF]/60 rounded-xl border border-[#0066FF]/20 text-xs space-y-1">
    <div className="flex justify-between text-[#525252]">
      <span>Kas Awal Laci:</span>
      <span className="font-bold">Rp 500.000</span>
    </div>
    <div className="flex justify-between text-[#525252]">
      <span>Penjualan Tunai Shift:</span>
      <span className="font-bold text-[#1D7F0E]">+ Rp 1.480.000</span>
    </div>
    <div className="flex justify-between text-[#0A0A0A] font-black pt-1 border-t border-[#0066FF]/20">
      <span>Target Kas Fisik di Laci:</span>
      <span className="text-[#0066FF]">Rp 1.980.000</span>
    </div>
  </div>
);

export const ShiftHandoverModal: React.FC<ShiftHandoverModalProps> = ({
  open,
  handoverForm,
  setHandoverForm,
  staffs,
  onSubmit,
  onClose,
}) => {
  if (!open) return null;

  return (
    <div className="motion-modal-overlay fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/50 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden border border-[#E2E2E2] motion-modal-panel">
        <div className="p-5 border-b border-[#E2E2E2] flex items-center justify-between bg-[#F6F6F6]/50">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-amber-600" />
            <h3 className="font-bold text-[#0A0A0A] text-base">
              Serah Terima & Tutup Shift Kasir
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#525252] hover:bg-[#E2E2E2] hover:text-[#525252] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="p-5 space-y-4 text-xs sm:text-sm">
          <HandoverCashSummary />

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-[#525252] mb-1">
                PJ Kasir yang Bertugas
              </label>
              <select
                value={handoverForm.cashierName}
                onChange={(e) =>
                  setHandoverForm({
                    ...handoverForm,
                    cashierName: e.target.value,
                  })
                }
                className="w-full px-3.5 py-2 rounded-xl border border-[#E2E2E2] bg-[#F6F6F6] focus:bg-white focus:border-[#0066FF] focus:outline-none"
              >
                {staffs.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name} ({s.role})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-bold text-[#525252] mb-1">
                Shift
              </label>
              <select
                value={handoverForm.shiftName}
                onChange={(e) =>
                  setHandoverForm({
                    ...handoverForm,
                    shiftName: e.target.value as "Shift Pagi" | "Shift Malam",
                  })
                }
                className="w-full px-3.5 py-2 rounded-xl border border-[#E2E2E2] bg-[#F6F6F6] focus:bg-white focus:border-[#0066FF] focus:outline-none"
              >
                <option value="Shift Pagi">Shift Pagi</option>
                <option value="Shift Malam">Shift Malam</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block font-bold text-[#525252] mb-1">
              Hitungan Uang Fisik Aktual di Laci (Rp) *
            </label>
            <input
              type="number"
              required
              value={handoverForm.physicalCashCount}
              onChange={(e) =>
                setHandoverForm({
                  ...handoverForm,
                  physicalCashCount: Number(e.target.value),
                })
              }
              className="w-full px-3.5 py-2 rounded-xl border border-[#E2E2E2] bg-[#F6F6F6] font-black text-[#0A0A0A] focus:bg-white focus:border-[#0066FF] focus:outline-none"
            />
            <span className="text-[11px] text-[#525252] mt-1 block">
              Hitung seluruh uang lembaran & koin di laci kasir sebelum serah
              terima ke kasir shift berikutnya.
            </span>
          </div>

          <div>
            <label className="block font-bold text-[#525252] mb-1">
              Catatan Serah Terima / Pesan untuk Shift Lanjutan
            </label>
            <textarea
              rows={2}
              placeholder="e.g. Biji kopi sisa 1.8kg, fresh milk aman, EDC BCA sudah di-settlement..."
              value={handoverForm.notes}
              onChange={(e) =>
                setHandoverForm({
                  ...handoverForm,
                  notes: e.target.value,
                })
              }
              className="w-full px-3.5 py-2 rounded-xl border border-[#E2E2E2] bg-[#F6F6F6] focus:bg-white focus:border-[#0066FF] focus:outline-none resize-none"
            />
          </div>

          <div className="pt-3 border-t border-[#E2E2E2] flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold text-[#525252] hover:bg-[#F6F6F6] cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl text-xs font-bold bg-[#0066FF] hover:bg-[#0052CC] text-white shadow-xs cursor-pointer"
            >
              Konfirmasi Serah Terima Shift
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
