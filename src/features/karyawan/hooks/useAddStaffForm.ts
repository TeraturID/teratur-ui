import { useState, type Dispatch, type FormEvent, type SetStateAction } from "react";
import { toast } from "sonner";
import { API_ROLE_MAP, INITIAL_NEW_STAFF } from "@/features/karyawan/utils/constants";
import type {
  CreateStaffPayload,
  UpdateStaffPayload,
} from "@/features/karyawan/hooks/useStaff";
import { getApiErrorMessage } from "@/shared/lib/apiResponse";
import type { EmploymentType } from "@/shared/types/api";
import type { NewStaffForm, Staff } from "@/features/karyawan/types";

interface UseAddStaffFormParams {
  createStaff: (payload: CreateStaffPayload) => Promise<unknown>;
  updateStaff: (args: { id: string; data: UpdateStaffPayload }) => Promise<unknown>;
  editingStaff: Staff | null;
  setEditingStaff: Dispatch<SetStateAction<Staff | null>>;
  setIsAddStaffOpen: (open: boolean) => void;
}

export const useAddStaffForm = ({
  createStaff,
  updateStaff,
  editingStaff,
  setEditingStaff,
  setIsAddStaffOpen,
}: UseAddStaffFormParams) => {
  const [newStaff, setNewStaff] = useState<NewStaffForm>(INITIAL_NEW_STAFF);

  const handleAddStaff = async (e: FormEvent) => {
    e.preventDefault();
    if (!newStaff.name.trim() || !newStaff.phone.trim()) {
      toast.error("Nama dan nomor WhatsApp wajib diisi!");
      return;
    }

    const empType: EmploymentType =
      newStaff.status === "Part-Time"
        ? "part_time"
        : newStaff.status === "Kontrak"
          ? "contract"
          : "full_time";

    const payload: CreateStaffPayload = {
      fullName: newStaff.name.trim(),
      role: API_ROLE_MAP[newStaff.role] || "barista",
      phone: newStaff.phone.trim(),
      email: newStaff.email.trim() || undefined,
      monthlySalaryIdr: Math.max(0, Math.round(Number(newStaff.baseSalary) || 0)),
      employmentType: empType,
    };

    try {
      if (editingStaff) {
        await updateStaff({ id: editingStaff.id, data: payload });
        toast.success(`Data karyawan "${newStaff.name}" berhasil diperbarui!`);
      } else {
        await createStaff(payload);
        toast.success(`Data karyawan "${newStaff.name}" berhasil disimpan.`);
      }
      setIsAddStaffOpen(false);
      setEditingStaff(null);
      setNewStaff(INITIAL_NEW_STAFF);
    } catch (error) {
      toast.error(
        getApiErrorMessage(
          error,
          editingStaff
            ? "Gagal memperbarui data karyawan."
            : "Gagal menyimpan data karyawan.",
        ),
      );
    }
  };

  return { newStaff, setNewStaff, handleAddStaff };
};
