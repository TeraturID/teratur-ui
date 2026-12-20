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
  Starter: { bg: "bg-[#F6F6F6]", text: "text-[#525252]", border: "border-[#E2E2E2]", label: "🌱 Starter" },
  Pro: { bg: "bg-[#ECFAE9]", text: "text-[#1D7F0E]", border: "border-[#48C92B]", label: "⚡ Pro" },
  Enterprise: { bg: "bg-[#EBF3FF]", text: "text-[#0052CC]", border: "border-[#0066FF]", label: "🚀 Enterprise" },
};
