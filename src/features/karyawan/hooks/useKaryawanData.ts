import { useMemo, useState } from "react";
import { useStaff } from "@/features/karyawan/hooks/useStaff";
import { useShifts } from "@/features/core/hooks/useShifts";
import { mapApiShift, mapApiStaff } from "@/features/karyawan/utils/mappers";
import type { ShiftLog, Staff } from "@/features/karyawan/types";

export const useKaryawanData = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRoleFilter, setSelectedRoleFilter] = useState("all");

  const staffHook = useStaff({ limit: 100 });
  const shiftHook = useShifts({ limit: 50 });

  const staffs: Staff[] = useMemo(
    () => staffHook.staffList.map(mapApiStaff),
    [staffHook.staffList],
  );

  const shiftLogs: ShiftLog[] = useMemo(
    () => (shiftHook.shifts || []).map((sh) => mapApiShift(sh, staffs)),
    [shiftHook.shifts, staffs],
  );

  const activeShift: ShiftLog | null = useMemo(
    () =>
      shiftHook.activeShift
        ? mapApiShift(shiftHook.activeShift, staffs)
        : null,
    [shiftHook.activeShift, staffs],
  );

  const filteredStaffs = staffs.filter((stf) => {
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      stf.name.toLowerCase().includes(query) ||
      stf.role.toLowerCase().includes(query) ||
      stf.phone.includes(searchQuery);
    const matchesRole =
      selectedRoleFilter === "all" || stf.role === selectedRoleFilter;
    return matchesSearch && matchesRole;
  });

  return {
    staffs,
    shiftLogs,
    activeShift,
    filteredStaffs,
    searchQuery,
    setSearchQuery,
    selectedRoleFilter,
    setSelectedRoleFilter,
    isLoadingStaff: staffHook.isLoadingStaff,
    staffError: staffHook.staffError,
    refetchStaff: staffHook.refetchStaff,
    createStaff: staffHook.createStaff,
    updateStaff: staffHook.updateStaff,
    deleteStaff: staffHook.deleteStaff,
    isLoadingShifts: shiftHook.isLoadingShifts,
    shiftsError: shiftHook.shiftsError,
    refetchShifts: shiftHook.refetchShifts,
    openShift: shiftHook.openShift,
    closeShift: shiftHook.closeShift,
    isOpeningShift: shiftHook.isOpeningShift,
    isClosingShift: shiftHook.isClosingShift,
  };
};
