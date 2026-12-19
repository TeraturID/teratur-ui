import React from "react";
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

  return (
    <MainLayout>
      <div className="space-y-5 max-w-3xl mx-auto pb-8">
        <ProfileAvatar user={p.user} bisnis={p.bisnis} />
        <AccountInfoSection user={p.user} onEdit={p.openEditUser} />
        <BusinessInfoSection bisnis={p.bisnis} onEdit={p.openEditBisnis} />
        <NotificationPreferencesSection
          notif={p.notif}
          onToggle={p.toggleNotif}
        />
        <AccountSecuritySection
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
      </div>
    </MainLayout>
  );
};
