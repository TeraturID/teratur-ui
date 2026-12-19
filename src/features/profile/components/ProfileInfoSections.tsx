import React from "react";
import {
  BadgeCheck,
  Building2,
  Calendar,
  Edit3,
  Mail,
  MapPin,
  Phone,
  Store,
  User,
} from "lucide-react";
import { ProfileSection } from "@/features/profile/components/ProfileSection";
import { ProfileInfoField } from "@/features/profile/components/ProfileInfoField";
import type { BisnisProfile, UserProfile } from "@/features/profile/types";

interface EditButtonProps {
  onClick: () => void;
}

const EditButton: React.FC<EditButtonProps> = ({ onClick }) => (
  <button
    onClick={onClick}
    className="flex items-center gap-1.5 text-xs font-bold text-[#337DBC] hover:bg-[#EFF6FF] px-3 py-1.5 rounded-lg transition"
  >
    <Edit3 className="w-3.5 h-3.5" /> Edit
  </button>
);

interface AccountInfoSectionProps {
  user: UserProfile;
  onEdit: () => void;
}

export const AccountInfoSection: React.FC<AccountInfoSectionProps> = ({
  user,
  onEdit,
}) => (
  <ProfileSection
    icon={<User className="w-4 h-4" />}
    title="Informasi Akun"
    subtitle="Data personal pemilik / pengguna utama"
    action={<EditButton onClick={onEdit} />}
  >
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      <ProfileInfoField
        label="Nama Lengkap"
        value={user.namaLengkap}
        icon={<User className="w-4 h-4" />}
      />
      <ProfileInfoField
        label="Jabatan / Peran"
        value={user.jabatan}
        icon={<BadgeCheck className="w-4 h-4" />}
      />
      <ProfileInfoField
        label="Alamat Email"
        value={user.email}
        icon={<Mail className="w-4 h-4" />}
      />
      <ProfileInfoField
        label="No. Handphone"
        value={user.noHP}
        icon={<Phone className="w-4 h-4" />}
      />
    </div>
  </ProfileSection>
);

interface BusinessInfoSectionProps {
  bisnis: BisnisProfile;
  onEdit: () => void;
}

export const BusinessInfoSection: React.FC<BusinessInfoSectionProps> = ({
  bisnis,
  onEdit,
}) => (
  <ProfileSection
    icon={<Building2 className="w-4 h-4" />}
    title="Informasi Usaha & Outlet"
    subtitle="Identitas bisnis yang terdaftar di TERATUR ID"
    action={<EditButton onClick={onEdit} />}
  >
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      <ProfileInfoField
        label="Nama Outlet"
        value={bisnis.namaOutlet}
        icon={<Store className="w-4 h-4" />}
      />
      <ProfileInfoField
        label="Jenis Usaha"
        value={bisnis.jenisUsaha}
        icon={<Building2 className="w-4 h-4" />}
      />
      <ProfileInfoField
        label="Alamat Outlet"
        value={bisnis.alamat}
        icon={<MapPin className="w-4 h-4" />}
      />
      <ProfileInfoField
        label="Kota / Wilayah"
        value={bisnis.kota}
        icon={<MapPin className="w-4 h-4" />}
      />
      <ProfileInfoField
        label="No. Telepon Outlet"
        value={bisnis.noTeleponOutlet}
        icon={<Phone className="w-4 h-4" />}
      />
      <ProfileInfoField
        label="Bergabung Sejak"
        value={bisnis.bergabungSejak}
        icon={<Calendar className="w-4 h-4" />}
      />
    </div>
  </ProfileSection>
);
