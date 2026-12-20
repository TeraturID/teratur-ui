import React from "react";
import { RefreshCw } from "lucide-react";
import type { WasteFormProps, WasteReason } from "../types";

export const DashboardWasteForm: React.FC<WasteFormProps> = ({
  ingredients,
  wasteItemId,
  onWasteItemIdChange,
  wasteQty,
  onWasteQtyChange,
  wasteReason,
  onWasteReasonChange,
  wasteNotes,
  onWasteNotesChange,
  onSubmit,
  onClose,
  isRecordingWaste,
}) => (
  <form
    onSubmit={(e) => {
      e.preventDefault();
    }}
    className="p-5 space-y-4 text-xs sm:text-sm"
  >
    <div>
      <label className="block font-bold text-[#525252] mb-1">
        Pilih Bahan Baku *
      </label>
      <select
        required
        value={wasteItemId}
        onChange={(e) => onWasteItemIdChange(e.target.value)}
        className="w-full px-3.5 py-2 rounded-xl border border-[#E2E2E2] bg-[#F6F6F6] focus:bg-white focus:border-[#0066FF] focus:outline-none"
      >
        <option value="">-- Pilih Bahan Baku --</option>
        {ingredients.map((ing) => (
          <option key={ing.id} value={ing.id}>
            {ing.name} ({ing.uom})
          </option>
        ))}
      </select>
    </div>

    <div className="grid grid-cols-2 gap-3">
      <div>
        <label className="block font-bold text-[#525252] mb-1">
          Jumlah Terbuang *
        </label>
        <input
          type="number"
          step="0.1"
          required
          value={wasteQty}
          onChange={(e) => onWasteQtyChange(e.target.value)}
          placeholder="e.g. 0.5"
          className="w-full px-3.5 py-2 rounded-xl border border-[#E2E2E2] bg-[#F6F6F6] focus:bg-white focus:border-[#0066FF] focus:outline-none"
        />
      </div>
      <div>
        <label className="block font-bold text-[#525252] mb-1">
          Alasan Waste
        </label>
        <select
          value={wasteReason}
          onChange={(e) =>
            onWasteReasonChange(e.target.value as WasteReason)
          }
          className="w-full px-3.5 py-2 rounded-xl border border-[#E2E2E2] bg-[#F6F6F6] focus:bg-white focus:border-[#0066FF] focus:outline-none"
        >
          <option value="expired">Kedaluwarsa (Expired)</option>
          <option value="damaged">Tumpah / Rusak</option>
          <option value="trial_fail">Salah Produksi / Recipe Fail</option>
          <option value="lost">Selisih Stock Opname</option>
        </select>
      </div>
    </div>

    <div>
      <label className="block font-bold text-[#525252] mb-1">
        Catatan Penanggung Jawab Kasir/Barista
      </label>
      <textarea
        rows={2}
        value={wasteNotes}
        onChange={(e) => onWasteNotesChange(e.target.value)}
        placeholder="e.g. Kemasan susu bocor saat pengiriman pagi..."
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
        onClick={onSubmit}
        disabled={isRecordingWaste}
        type="button"
        className="px-4 py-2 rounded-xl text-xs font-bold bg-[#0066FF] hover:bg-[#0052CC] text-white shadow-sm shadow-[#0066FF]/30 cursor-pointer disabled:opacity-60 flex items-center gap-1.5"
      >
        {isRecordingWaste ? (
          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
        ) : null}
        Simpan Catatan Waste
      </button>
    </div>
  </form>
);
