import { useState } from "react";
import { useStaff } from "@/features/karyawan/hooks/useStaff";
import { useShifts } from "@/features/core/hooks/useShifts";
import { usePayroll } from "@/features/karyawan/hooks/usePayroll";
import {
  INITIAL_SHIFT_LOGS,
  INITIAL_STAFFS,
} from "@/features/karyawan/data/karyawanData";
import { mapApiShift, mapApiStaff } from "@/features/karyawan/utils/mappers";
import type { ShiftLog, Staff } from "@/features/karyawan/types";

export const useKaryawanData = () => {
  const [localStaffs, setLocalStaffs] = useState<Staff[]>(INITIAL_STAFFS);
  const [localShiftLogs, setLocalShiftLogs] =
    useState<ShiftLog[]>(INITIAL_SHIFT_LOGS);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRoleFilter, setSelectedRoleFilter] = useState("all");

  const { staff: beStaff, createStaff } = useStaff();
  const { shifts: beShifts } = useShifts();
  usePayroll();

  const staffs: Staff[] =
    beStaff && beStaff.length > 0 ? beStaff.map(mapApiStaff) : localStaffs;

  const shiftLogs: ShiftLog[] =
    beShifts && beShifts.length > 0
      ? beShifts.map(mapApiShift)
      : localShiftLogs;

  const filteredStaffs = staffs.filter((stf) => {
    const matchesSearch =
      stf.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stf.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stf.phone.includes(searchQuery);
    const matchesRole =
      selectedRoleFilter === "all" || stf.role === selectedRoleFilter;
    return matchesSearch && matchesRole;
  });

  return {
    staffs,
    shiftLogs,
    filteredStaffs,
    searchQuery,
    setSearchQuery,
    selectedRoleFilter,
    setSelectedRoleFilter,
    createStaff,
    localStaffs,
    setLocalStaffs,
    localShiftLogs,
    setLocalShiftLogs,
  };
};
