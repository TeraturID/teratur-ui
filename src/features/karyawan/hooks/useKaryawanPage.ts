import { useState } from "react";
import { useKaryawanData } from "@/features/karyawan/hooks/useKaryawanData";
import { useAddStaffForm } from "@/features/karyawan/hooks/useAddStaffForm";
import { useShiftHandover } from "@/features/karyawan/hooks/useShiftHandover";
import type { KaryawanTab, Staff } from "@/features/karyawan/types";

export const useKaryawanPage = () => {
  const data = useKaryawanData();
  const [activeTab, setActiveTab] = useState<KaryawanTab>("directory");
  const [isAddStaffOpen, setIsAddStaffOpen] = useState(false);
  const [isShiftHandoverOpen, setIsShiftHandoverOpen] = useState(false);
  const [selectedStaffForSlip, setSelectedStaffForSlip] =
    useState<Staff | null>(null);

  const addStaff = useAddStaffForm({
    staffs: data.staffs,
    createStaff: data.createStaff,
    localStaffs: data.localStaffs,
    setLocalStaffs: data.setLocalStaffs,
    setIsAddStaffOpen,
  });

  const handover = useShiftHandover({
    localShiftLogs: data.localShiftLogs,
    setLocalShiftLogs: data.setLocalShiftLogs,
    setIsShiftHandoverOpen,
  });

  return {
    ...data,
    ...addStaff,
    ...handover,
    activeTab,
    setActiveTab,
    isAddStaffOpen,
    setIsAddStaffOpen,
    isShiftHandoverOpen,
    setIsShiftHandoverOpen,
    selectedStaffForSlip,
    setSelectedStaffForSlip,
  };
};
