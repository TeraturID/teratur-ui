import React, { type Dispatch, type FormEvent, type SetStateAction } from "react";
import { UserPlus, X } from "lucide-react";
import { AddStaffFields } from "@/features/karyawan/components/AddStaffFields";
import type { NewStaffForm } from "@/features/karyawan/types";

interface AddStaffModalProps {
  open: boolean;
  isEditing?: boolean;
  newStaff: NewStaffForm;
  setNewStaff: Dispatch<SetStateAction<NewStaffForm>>;
  onSubmit: (e: FormEvent) => void;
  onClose: () => void;
}

export const AddStaffModal: React.FC<AddStaffModalProps> = ({
  open,
  isEditing = false,
  newStaff,
  setNewStaff,
  onSubmit,
  onClose,
}) => {
  if (!open) return null;

  return (
    <div className="motion-modal-overlay fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/50 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden border border-[#E2E2E2] motion-modal-panel">
        <div className="p-5 border-b border-[#E2E2E2] flex items-center justify-between bg-[#F6F6F6]/50">
          <div className="flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-[#0066FF]" />
            <h3 className="font-bold text-[#0A0A0A] text-base">
              {isEditing
                ? "Edit Data Karyawan"
                : "Tambah Data Karyawan Baru"}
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
          <AddStaffFields newStaff={newStaff} setNewStaff={setNewStaff} />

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
              {isEditing ? "Simpan Perubahan" : "Simpan Data Staf"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
