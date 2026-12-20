import { useState } from "react";
import { toast } from "sonner";
import { useKaryawanData } from "@/features/karyawan/hooks/useKaryawanData";
import { useAddStaffForm } from "@/features/karyawan/hooks/useAddStaffForm";
import { useShiftHandover } from "@/features/karyawan/hooks/useShiftHandover";
import { usePayroll } from "@/features/karyawan/hooks/usePayroll";
import {
  INITIAL_PAYROLL_FORM,
  usePayrollForm,
} from "@/features/karyawan/hooks/usePayrollForm";
import {
  INITIAL_NEW_STAFF,
  INITIAL_SHIFT_FORM,
} from "@/features/karyawan/utils/constants";
import {
  downloadPayrollCsv,
  getCurrentMonthRange,
  getLatestPayrollForStaff,
} from "@/features/karyawan/utils/payrollHelpers";
import { getApiErrorMessage } from "@/shared/lib/apiResponse";
import type { PayrollStub } from "@/shared/types/api";
import type { KaryawanTab, Staff } from "@/features/karyawan/types";

export const useKaryawanPage = () => {
  const data = useKaryawanData();
  const payrollHook = usePayroll({ limit: 50 });
  const [activeTab, setActiveTab] = useState<KaryawanTab>("directory");
  const [isAddStaffOpen, setIsAddStaffOpen] = useState(false);
  const [editingStaff, setEditingStaff] = useState<Staff | null>(null);
  const [isShiftHandoverOpen, setIsShiftHandoverOpen] = useState(false);
  const [isPayrollModalOpen, setIsPayrollModalOpen] = useState(false);
  const [selectedSlip, setSelectedSlip] = useState<{
    staff: Staff;
    payroll: PayrollStub | null;
  } | null>(null);

  const addStaff = useAddStaffForm({
    createStaff: data.createStaff,
    updateStaff: data.updateStaff,
    editingStaff,
    setEditingStaff,
    setIsAddStaffOpen,
  });

  const handover = useShiftHandover({
    activeShift: data.activeShift,
    openShift: data.openShift,
    closeShift: data.closeShift,
    setIsShiftHandoverOpen,
  });

  const payrollForm = usePayrollForm({
    createPayrollStub: payrollHook.createPayrollStub,
    setIsPayrollModalOpen,
  });

  const handleOpenAddStaff = () => {
    setEditingStaff(null);
    addStaff.setNewStaff(INITIAL_NEW_STAFF);
    setIsAddStaffOpen(true);
  };

  const handleOpenEditStaff = (stf: Staff) => {
    setEditingStaff(stf);
    addStaff.setNewStaff({
      name: stf.name,
      role: stf.role,
      phone: stf.phone === "-" ? "" : stf.phone,
      email: stf.email === "-" ? "" : stf.email,
      status: stf.status,
      baseSalary: stf.baseSalary,
    });
    setIsAddStaffOpen(true);
  };

  const handleCloseStaffModal = () => {
    setIsAddStaffOpen(false);
    setEditingStaff(null);
    addStaff.setNewStaff(INITIAL_NEW_STAFF);
  };

  const handleDeleteStaff = async (stf: Staff) => {
    if (!window.confirm(`Hapus data karyawan "${stf.name}"?`)) return;
    try {
      await data.deleteStaff(stf.id);
      toast.success(`Karyawan "${stf.name}" berhasil dihapus.`);
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Gagal menghapus data karyawan."));
    }
  };

  const handleOpenShiftHandover = () => {
    handover.setShiftForm(INITIAL_SHIFT_FORM);
    setIsShiftHandoverOpen(true);
  };

  const handleOpenPayrollModal = () => {
    const firstStaff = data.staffs[0];
    payrollForm.setPayrollForm({
      ...INITIAL_PAYROLL_FORM,
      ...getCurrentMonthRange(),
      staffId: firstStaff?.id || "",
      baseSalaryIdr: firstStaff?.baseSalary || 0,
    });
    setIsPayrollModalOpen(true);
  };

  const handleOpenSlip = (staff: Staff, payroll?: PayrollStub | null) => {
    setSelectedSlip({
      staff,
      payroll:
        payroll !== undefined
          ? payroll
          : getLatestPayrollForStaff(payrollHook.payrolls, staff),
    });
  };

  const handleExportPayroll = () => {
    if (payrollHook.payrolls.length === 0) {
      toast.info("Belum ada data payroll untuk diekspor.");
      return;
    }
    downloadPayrollCsv(payrollHook.payrolls);
    toast.success("Rekap payroll berhasil diunduh sebagai CSV.");
  };

  return {
    ...data,
    ...addStaff,
    ...handover,
    ...payrollForm,
    payrolls: payrollHook.payrolls,
    isLoadingPayroll: payrollHook.isLoading,
    payrollError: payrollHook.error,
    refetchPayroll: payrollHook.refetch,
    isCreatingPayroll: payrollHook.isCreatingPayrollStub,
    activeTab,
    setActiveTab,
    isAddStaffOpen,
    setIsAddStaffOpen,
    editingStaff,
    handleOpenAddStaff,
    handleOpenEditStaff,
    handleCloseStaffModal,
    handleDeleteStaff,
    isShiftHandoverOpen,
    setIsShiftHandoverOpen,
    handleOpenShiftHandover,
    isPayrollModalOpen,
    setIsPayrollModalOpen,
    handleOpenPayrollModal,
    handleExportPayroll,
    selectedSlip,
    setSelectedSlip,
    handleOpenSlip,
  };
};
