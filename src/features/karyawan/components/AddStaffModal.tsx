import React, { type Dispatch, type FormEvent, type SetStateAction } from "react";
import { UserPlus, X } from "lucide-react";
import { AddStaffFields } from "@/features/karyawan/components/AddStaffFields";
import type { NewStaffForm } from "@/features/karyawan/types";

interface AddStaffModalProps {
  open: boolean;
  newStaff: NewStaffForm;
  setNewStaff: Dispatch<SetStateAction<NewStaffForm>>;
  onSubmit: (e: FormEvent) => void;
  onClose: () => void;
}

export const AddStaffModal: React.FC<AddStaffModalProps> = ({
  open,
  newStaff,
  setNewStaff,
  onSubmit,
  onClose,
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-[#337DBC]" />
            <h3 className="font-bold text-slate-900 text-base">
              Tambah Data Karyawan Baru
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="p-5 space-y-4 text-xs sm:text-sm">
          <AddStaffFields newStaff={newStaff} setNewStaff={setNewStaff} />

          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-100 cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl text-xs font-bold bg-[#337DBC] hover:bg-[#28669b] text-white shadow-xs cursor-pointer"
            >
              Simpan Data Staf
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
