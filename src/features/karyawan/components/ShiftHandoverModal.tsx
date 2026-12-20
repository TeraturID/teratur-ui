import React, { type Dispatch, type FormEvent, type SetStateAction } from "react";
import { Clock, X } from "lucide-react";
import { ActiveShiftSummary } from "@/features/karyawan/components/ActiveShiftSummary";
import { ShiftCloseFields } from "@/features/karyawan/components/ShiftCloseFields";
import { ShiftOpenFields } from "@/features/karyawan/components/ShiftOpenFields";
import type { ShiftForm, ShiftLog, Staff } from "@/features/karyawan/types";

interface ShiftHandoverModalProps {
  open: boolean;
  activeShift: ShiftLog | null;
  shiftForm: ShiftForm;
  setShiftForm: Dispatch<SetStateAction<ShiftForm>>;
  staffs: Staff[];
  isSubmitting: boolean;
  onSubmit: (e: FormEvent) => void;
  onClose: () => void;
}

export const ShiftHandoverModal: React.FC<ShiftHandoverModalProps> = ({
  open,
  activeShift,
  shiftForm,
  setShiftForm,
  staffs,
  isSubmitting,
  onSubmit,
  onClose,
}) => {
  if (!open) return null;
  const isClosing = Boolean(activeShift);

  return (
    <div className="motion-modal-overlay fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/50 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden border border-[#E2E2E2] motion-modal-panel">
        <div className="p-5 border-b border-[#E2E2E2] flex items-center justify-between bg-[#F6F6F6]/50">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-amber-600" />
            <h3 className="font-bold text-[#0A0A0A] text-base">
              {isClosing
                ? "Serah Terima & Tutup Shift Kasir"
                : "Buka Shift Kasir Baru"}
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
          {activeShift ? (
            <>
              <ActiveShiftSummary shift={activeShift} />
              <p className="text-xs text-[#525252]">
                PJ Kasir: <strong>{activeShift.cashierName}</strong> •{" "}
                {activeShift.shiftName} • Dibuka {activeShift.openedTime} WIB
              </p>
              <ShiftCloseFields
                shiftForm={shiftForm}
                setShiftForm={setShiftForm}
              />
            </>
          ) : (
            <>
              <ShiftOpenFields
                shiftForm={shiftForm}
                setShiftForm={setShiftForm}
                staffs={staffs}
              />
            </>
          )}

          <div>
            <label className="block font-bold text-[#525252] mb-1">
              {isClosing
                ? "Catatan Serah Terima / Pesan untuk Shift Lanjutan"
                : "Catatan Shift (opsional)"}
            </label>
            <textarea
              rows={2}
              placeholder={
                isClosing
                  ? "e.g. Stok bahan sudah dicek, EDC sudah di-settlement..."
                  : "e.g. Kas laci sudah dihitung ulang..."
              }
              value={shiftForm.notes}
              onChange={(e) =>
                setShiftForm({ ...shiftForm, notes: e.target.value })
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
              disabled={isSubmitting}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-[#0066FF] hover:bg-[#0052CC] text-white shadow-xs cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting
                ? "Memproses..."
                : isClosing
                  ? "Konfirmasi Serah Terima Shift"
                  : "Buka Shift Kasir"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
