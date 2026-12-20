import React from "react";
import { MainLayout } from "@/app/layouts/MainLayout";
import { useKaryawanPage } from "@/features/karyawan/hooks/useKaryawanPage";
import { KaryawanHeader } from "@/features/karyawan/components/KaryawanHeader";
import { SummaryStats } from "@/features/karyawan/components/SummaryStats";
import { TabsNav } from "@/features/karyawan/components/TabsNav";
import { StaffDirectoryTab } from "@/features/karyawan/components/StaffDirectoryTab";
import { ShiftTab } from "@/features/karyawan/components/ShiftTab";
import { RosterTab } from "@/features/karyawan/components/RosterTab";
import { PerformanceTab } from "@/features/karyawan/components/PerformanceTab";
import { PayrollTab } from "@/features/karyawan/components/PayrollTab";
import { AddStaffModal } from "@/features/karyawan/components/AddStaffModal";
import { ShiftHandoverModal } from "@/features/karyawan/components/ShiftHandoverModal";
import { PayrollFormModal } from "@/features/karyawan/components/PayrollFormModal";
import { SlipModal } from "@/features/karyawan/components/SlipModal";

export const KaryawanPage: React.FC = () => {
  const p = useKaryawanPage();

  return (
    <MainLayout>
      <div className="bg-[#F6F6F6] min-h-screen text-[#0A0A0A] selection:bg-[#0066FF]/10">
        <div className="mx-auto space-y-4 sm:space-y-6">
          <KaryawanHeader
            hasActiveShift={Boolean(p.activeShift)}
            onOpenShiftHandover={p.handleOpenShiftHandover}
            onOpenAddStaff={p.handleOpenAddStaff}
          />

          <SummaryStats
            staffs={p.staffs}
            activeShift={p.activeShift}
            shiftLogs={p.shiftLogs}
            onOpenPayroll={() => p.setActiveTab("payroll")}
          />

          <TabsNav activeTab={p.activeTab} onChange={p.setActiveTab} />

          {p.activeTab === "directory" && (
            <StaffDirectoryTab
              filteredStaffs={p.filteredStaffs}
              isLoading={p.isLoadingStaff}
              isError={Boolean(p.staffError)}
              onRetry={() => p.refetchStaff()}
              searchQuery={p.searchQuery}
              setSearchQuery={p.setSearchQuery}
              selectedRoleFilter={p.selectedRoleFilter}
              setSelectedRoleFilter={p.setSelectedRoleFilter}
              onOpenSlip={p.handleOpenSlip}
              onEditStaff={p.handleOpenEditStaff}
              onDeleteStaff={p.handleDeleteStaff}
            />
          )}

          {p.activeTab === "shift" && (
            <ShiftTab
              activeShift={p.activeShift}
              shiftLogs={p.shiftLogs}
              isLoading={p.isLoadingShifts}
              isError={Boolean(p.shiftsError)}
              onRetry={() => p.refetchShifts()}
              onOpenHandover={p.handleOpenShiftHandover}
            />
          )}

          {p.activeTab === "roster" && <RosterTab />}

          {p.activeTab === "performance" && (
            <PerformanceTab staffs={p.staffs} />
          )}

          {p.activeTab === "payroll" && (
            <PayrollTab
              payrolls={p.payrolls}
              staffs={p.staffs}
              isLoading={p.isLoadingPayroll}
              isError={Boolean(p.payrollError)}
              onRetry={() => p.refetchPayroll()}
              onOpenCreate={p.handleOpenPayrollModal}
              onExport={p.handleExportPayroll}
              onSelectSlip={p.handleOpenSlip}
            />
          )}

          <AddStaffModal
            open={p.isAddStaffOpen}
            isEditing={Boolean(p.editingStaff)}
            newStaff={p.newStaff}
            setNewStaff={p.setNewStaff}
            onSubmit={p.handleAddStaff}
            onClose={p.handleCloseStaffModal}
          />

          <ShiftHandoverModal
            open={p.isShiftHandoverOpen}
            activeShift={p.activeShift}
            shiftForm={p.shiftForm}
            setShiftForm={p.setShiftForm}
            staffs={p.staffs}
            isSubmitting={p.isOpeningShift || p.isClosingShift}
            onSubmit={p.handleProcessShiftHandover}
            onClose={() => p.setIsShiftHandoverOpen(false)}
          />

          <PayrollFormModal
            open={p.isPayrollModalOpen}
            payrollForm={p.payrollForm}
            setPayrollForm={p.setPayrollForm}
            staffs={p.staffs}
            isSubmitting={p.isCreatingPayroll}
            onSubmit={p.handleCreatePayroll}
            onClose={() => p.setIsPayrollModalOpen(false)}
          />

          <SlipModal
            staff={p.selectedSlip?.staff ?? null}
            payroll={p.selectedSlip?.payroll ?? null}
            onClose={() => p.setSelectedSlip(null)}
          />
        </div>
      </div>
    </MainLayout>
  );
};
