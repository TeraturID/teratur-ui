import React from "react";
import { ChevronRight, Lock, Shield } from "lucide-react";
import { ProfileSection } from "@/features/profile/components/ProfileSection";

interface AccountSecuritySectionProps {
  onOpenPassword: () => void;
}

export const AccountSecuritySection: React.FC<AccountSecuritySectionProps> = ({
  onOpenPassword,
}) => (
  <ProfileSection
    icon={<Shield className="w-4 h-4" />}
    title="Keamanan Akun"
    subtitle="Kelola password dan keamanan akun Anda"
  >
    <div className="space-y-3">
      <button
        onClick={onOpenPassword}
        className="w-full flex items-center justify-between p-4 bg-[#F6F6F6] rounded-xl border border-[#E2E2E2] hover:bg-[#F6F6F6] hover:border-[#E2E2E2] transition group"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#ECFAE9] text-[#1D7F0E] rounded-lg">
            <Lock className="w-4 h-4" />
          </div>
          <div className="text-left">
            <p className="text-sm font-semibold text-[#0A0A0A]">
              Ganti Password
            </p>
            <p className="text-xs text-[#525252]">
              Perbarui password akun untuk keamanan lebih baik
            </p>
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-[#E2E2E2] group-hover:text-[#0066FF] transition" />
      </button>

      <div className="p-4 bg-[#F6F6F6] rounded-xl border border-[#E2E2E2]">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 bg-[#EBF3FF] text-[#0066FF] rounded-lg">
            <Shield className="w-4 h-4" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#0A0A0A]">Sesi Aktif</p>
            <p className="text-xs text-[#525252]">
              Perangkat yang sedang login ke akun ini
            </p>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-[#E2E2E2] p-3 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-[#0A0A0A]">
              Chrome — Windows 11
            </p>
            <p className="text-[10px] text-[#525252] mt-0.5">
              Jakarta · Aktif sekarang
            </p>
          </div>
          <span className="w-2 h-2 rounded-full bg-[#48C92B] shadow-[0_0_6px_#48C92B]" />
        </div>
      </div>

      <div className="p-4 bg-[#FFF5F5] rounded-xl border border-[#FCA5A5]">
        <p className="text-sm font-bold text-[#DC2626] mb-1">Zona Berbahaya</p>
        <p className="text-xs text-[#EF4444] mb-3">
          Tindakan ini bersifat permanen dan tidak dapat dibatalkan.
        </p>
        <button className="text-xs font-bold text-[#DC2626] border border-[#FCA5A5] bg-white hover:bg-[#FEE2E2] px-3 py-1.5 rounded-lg transition">
          Nonaktifkan Akun
        </button>
      </div>
    </div>
  </ProfileSection>
);
