import { useState, type Dispatch, type FormEvent, type SetStateAction } from "react";
import { toast } from "sonner";
import { API_ROLE_MAP, INITIAL_NEW_STAFF } from "@/features/karyawan/data/karyawanData";
import type { CreateStaffPayload } from "@/features/karyawan/hooks/useStaff";
import type { EmploymentType } from "@/shared/types/api";
import type { NewStaffForm, Staff } from "@/features/karyawan/types";

interface UseAddStaffFormParams {
  staffs: Staff[];
  createStaff: (payload: CreateStaffPayload) => Promise<unknown>;
  localStaffs: Staff[];
  setLocalStaffs: Dispatch<SetStateAction<Staff[]>>;
  setIsAddStaffOpen: (open: boolean) => void;
}

export const useAddStaffForm = ({
  staffs,
  createStaff,
  localStaffs,
  setLocalStaffs,
  setIsAddStaffOpen,
}: UseAddStaffFormParams) => {
  const [newStaff, setNewStaff] = useState<NewStaffForm>(INITIAL_NEW_STAFF);

  const handleAddStaff = async (e: FormEvent) => {
    e.preventDefault();
    if (!newStaff.name || !newStaff.phone) {
      toast.error("Nama dan nomor WhatsApp wajib diisi!");
      return;
    }

    const empType: EmploymentType =
      newStaff.status === "Part-Time"
        ? "part_time"
        : newStaff.status === "Kontrak"
          ? "contract"
          : "full_time";

    try {
      await createStaff({
        fullName: newStaff.name,
        role: API_ROLE_MAP[newStaff.role] || "barista",
        phone: newStaff.phone,
        email: newStaff.email || undefined,
        monthlySalaryIdr: Number(newStaff.baseSalary),
        employmentType: empType,
      });
      toast.success(
        `Data karyawan "${newStaff.name}" berhasil disimpan ke server!`,
      );
    } catch {
      const created: Staff = {
        id: `STF-00${staffs.length + 1}`,
        name: newStaff.name,
        role: newStaff.role,
        phone: newStaff.phone,
        email:
          newStaff.email ||
          `${newStaff.name.toLowerCase().replace(/\s+/g, ".")}@teratur.id`,
        status: newStaff.status,
        joinedDate: new Date().toLocaleDateString("id-ID", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
        baseSalary: Number(newStaff.baseSalary),
        allowance: Number(newStaff.allowance),
        currentShift: newStaff.currentShift,
        totalSalesHandled: 0,
        totalTrx: 0,
        ratingScore: 5.0,
      };
      setLocalStaffs([created, ...localStaffs]);
      toast.info(`Data karyawan disimpan secara lokal.`);
    }

    setIsAddStaffOpen(false);
    setNewStaff(INITIAL_NEW_STAFF);
  };

  return { newStaff, setNewStaff, handleAddStaff };
};
