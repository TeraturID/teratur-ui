import React from "react";
import {
  BadgeCheck,
  Calendar,
  Camera,
  CheckCircle,
  Store,
} from "lucide-react";
import { PAKET_STYLE } from "@/features/profile/data/profileData";
import type { BisnisProfile, UserProfile } from "@/features/profile/types";

interface ProfileAvatarProps {
  user: UserProfile;
  bisnis: BisnisProfile;
}

export const ProfileAvatar: React.FC<ProfileAvatarProps> = ({
  user,
  bisnis,
}) => {
  const paket = PAKET_STYLE[bisnis.paket];
  const initials = user.namaLengkap
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 p-5 sm:p-6 bg-white rounded-2xl border border-[#E9EDF3] shadow-sm">
      <div className="relative shrink-0">
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-[#84C163] to-[#337DBC] flex items-center justify-center text-white text-2xl sm:text-3xl font-black shadow-lg">
          {user.foto ? (
            <img
              src={user.foto}
              alt="Avatar"
              className="w-full h-full rounded-2xl object-cover"
            />
          ) : (
            initials
          )}
        </div>
        <button className="absolute -bottom-1.5 -right-1.5 w-7 h-7 bg-[#337DBC] text-white rounded-xl flex items-center justify-center shadow-md hover:bg-[#28669b] transition">
          <Camera className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="flex-1 text-center sm:text-left">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-1">
          <h2 className="text-xl font-extrabold text-[#1E293B]">
            {user.namaLengkap}
          </h2>
          <span
            className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${paket.bg} ${paket.text} ${paket.border}`}
          >
            <BadgeCheck className="w-3 h-3" /> {paket.label} Plan
          </span>
        </div>
        <p className="text-sm text-[#64748B] mb-2">{user.jabatan}</p>
        <div className="flex flex-col sm:flex-row gap-3 text-xs text-[#64748B]">
          <span className="flex items-center gap-1.5 justify-center sm:justify-start">
            <Store className="w-3.5 h-3.5 text-[#84C163]" /> {bisnis.namaOutlet}
          </span>
          <span className="flex items-center gap-1.5 justify-center sm:justify-start">
            <Calendar className="w-3.5 h-3.5 text-[#337DBC]" /> Bergabung{" "}
            {bisnis.bergabungSejak}
          </span>
          <span className="flex items-center gap-1.5 justify-center sm:justify-start">
            <CheckCircle className="w-3.5 h-3.5 text-[#84C163]" /> Akun
            Terverifikasi
          </span>
        </div>
      </div>
    </div>
  );
};
