import React from "react";
import { toast } from "sonner";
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
import { SlipModal } from "@/features/karyawan/components/SlipModal";
import type { Staff } from "@/features/karyawan/types";

export const KaryawanPage: React.FC = () => {
  const p = useKaryawanPage();

  const handleOpenSlip = (stf: Staff) => {
    p.setSelectedStaffForSlip(stf);
    toast.info(`Membuka slip gaji & detail ${stf.name}`);
  };

  return (
    <MainLayout>
      <div className="bg-[#F6F6F6] min-h-screen  text-[#0A0A0A] selection:bg-[#0066FF]/10">
        <div className="mx-auto space-y-4 sm:space-y-6">
          <KaryawanHeader
            onOpenShiftHandover={() => p.setIsShiftHandoverOpen(true)}
            onOpenAddStaff={() => p.setIsAddStaffOpen(true)}
          />

          <SummaryStats
            staffs={p.staffs}
            onOpenPayroll={() => p.setActiveTab("payroll")}
          />

          <TabsNav activeTab={p.activeTab} onChange={p.setActiveTab} />

          {p.activeTab === "directory" && (
            <StaffDirectoryTab
              filteredStaffs={p.filteredStaffs}
              searchQuery={p.searchQuery}
              setSearchQuery={p.setSearchQuery}
              selectedRoleFilter={p.selectedRoleFilter}
              setSelectedRoleFilter={p.setSelectedRoleFilter}
              onOpenSlip={handleOpenSlip}
            />
          )}

          {p.activeTab === "shift" && (
            <ShiftTab
              shiftLogs={p.shiftLogs}
              onOpenHandover={() => p.setIsShiftHandoverOpen(true)}
            />
          )}

          {p.activeTab === "roster" && <RosterTab staffs={p.staffs} />}

          {p.activeTab === "performance" && (
            <PerformanceTab staffs={p.staffs} />
          )}

          {p.activeTab === "payroll" && (
            <PayrollTab
              staffs={p.staffs}
              onSelectSlip={p.setSelectedStaffForSlip}
            />
          )}

          <AddStaffModal
            open={p.isAddStaffOpen}
            newStaff={p.newStaff}
            setNewStaff={p.setNewStaff}
            onSubmit={p.handleAddStaff}
            onClose={() => p.setIsAddStaffOpen(false)}
          />

          <ShiftHandoverModal
            open={p.isShiftHandoverOpen}
            handoverForm={p.handoverForm}
            setHandoverForm={p.setHandoverForm}
            staffs={p.staffs}
            onSubmit={p.handleProcessShiftHandover}
            onClose={() => p.setIsShiftHandoverOpen(false)}
          />

          <SlipModal
            staff={p.selectedStaffForSlip}
            onClose={() => p.setSelectedStaffForSlip(null)}
          />
        </div>
      </div>
    </MainLayout>
  );
};
