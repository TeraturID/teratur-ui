import React from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";
import { MainLayout } from "@/app/layouts/MainLayout";
import { useProfile } from "@/features/profile/hooks/useProfile";
import { ProfileAvatar } from "@/features/profile/components/ProfileAvatar";
import {
  AccountInfoSection,
  BusinessInfoSection,
} from "@/features/profile/components/ProfileInfoSections";
import { NotificationPreferencesSection } from "@/features/profile/components/NotificationPreferencesSection";
import { AccountSecuritySection } from "@/features/profile/components/AccountSecuritySection";
import { EditUserModal } from "@/features/profile/components/EditUserModal";
import { EditBusinessModal } from "@/features/profile/components/EditBusinessModal";
import { ChangePasswordModal } from "@/features/profile/components/ChangePasswordModal";

export const ProfilePage: React.FC = () => {
  const p = useProfile();

  const renderBody = () => {
    if (p.isLoading) {
      return (
        <div className="bg-white rounded-2xl border border-[#E2E2E2] p-10 text-center text-sm font-semibold text-[#525252]">
          Memuat profil...
        </div>
      );
    }

    if (p.isError || !p.user || !p.bisnis) {
      return (
        <div className="bg-white rounded-2xl border border-[#E2E2E2] p-10 text-center space-y-3">
          <AlertTriangle className="w-8 h-8 text-rose-500 mx-auto" />
          <p className="text-sm font-bold text-[#0A0A0A]">
            Gagal memuat profil akun
          </p>
          <p className="text-xs text-[#525252]">
            Pastikan server backend berjalan dan outlet aktif sudah tersedia.
          </p>
          <button
            onClick={p.onRetry}
            className="px-4 py-2 bg-[#0066FF] text-white text-xs font-bold rounded-xl inline-flex items-center gap-2 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Coba Lagi
          </button>
        </div>
      );
    }

    const user = p.user;
    const bisnis = p.bisnis;

    return (
      <>
        <ProfileAvatar user={user} bisnis={bisnis} />
        <AccountInfoSection user={user} onEdit={p.openEditUser} />
        <BusinessInfoSection bisnis={bisnis} onEdit={p.openEditBisnis} />
        <NotificationPreferencesSection
          notif={p.notif}
          onToggle={p.toggleNotif}
        />
        <AccountSecuritySection
          sessions={p.sessions}
          isLoadingSessions={p.isLoadingSessions}
          isRevokingSession={p.isRevokingSession}
          isDisablingAccount={p.isDisablingAccount}
          onRevokeSession={p.handleRevokeSession}
          onDisableAccount={p.handleDisableAccount}
          onOpenPassword={() => p.setIsPasswordOpen(true)}
        />

        <EditUserModal
          open={p.isEditUserOpen}
          form={p.userForm}
          onClose={() => p.setIsEditUserOpen(false)}
          onSave={p.saveUser}
        />
        <EditBusinessModal
          open={p.isEditBisnisOpen}
          form={p.bisnisForm}
          onClose={() => p.setIsEditBisnisOpen(false)}
          onSave={p.saveBisnis}
        />
        <ChangePasswordModal
          open={p.isPasswordOpen}
          form={p.passForm}
          showOldPass={p.showOldPass}
          showNewPass={p.showNewPass}
          onToggleOldPass={p.setShowOldPass}
          onToggleNewPass={p.setShowNewPass}
          onClose={() => {
            p.setIsPasswordOpen(false);
            p.passForm.resetFields();
          }}
          onSave={p.savePassword}
        />
      </>
    );
  };

  return (
    <MainLayout>
      <div className="space-y-5 max-w-3xl mx-auto pb-8">{renderBody()}</div>
    </MainLayout>
  );
};
