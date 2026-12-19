import type { BisnisProfile, NotifSetting, UserProfile } from "@/features/profile/types";

export const initUser: UserProfile = {
  namaLengkap: "Julian Firmansyah",
  jabatan: "Owner / Pemilik Usaha",
  email: "julian@teratur.id",
  noHP: "+62 812-3456-7890",
  foto: null,
};

export const initBisnis: BisnisProfile = {
  namaOutlet: "Kopi Teratur Flagship",
  jenisUsaha: "Coffee Shop & Bakery",
  alamat: "Jl. Sudirman No. 45, Blok B",
  kota: "Jakarta Pusat",
  noTeleponOutlet: "+62 21-5555-1234",
  bergabungSejak: "Januari 2024",
  paket: "Pro",
};

export const initNotif: NotifSetting = {
  stokMenurun: true,
  laporanHarian: true,
  transaksiMasuk: false,
  pengingat: true,
};

export const PAKET_STYLE: Record<BisnisProfile["paket"], { bg: string; text: string; border: string; label: string }> = {
  Starter: { bg: "bg-slate-100", text: "text-slate-600", border: "border-slate-300", label: "🌱 Starter" },
  Pro: { bg: "bg-[#E8F5E9]", text: "text-[#2E7D32]", border: "border-[#84C163]", label: "⚡ Pro" },
  Enterprise: { bg: "bg-[#EFF6FF]", text: "text-[#1E40AF]", border: "border-[#337DBC]", label: "🚀 Enterprise" },
};
