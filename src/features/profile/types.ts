export interface UserProfile {
  namaLengkap: string;
  jabatan: string;
  email: string;
  noHP: string;
  foto: string | null;
}

export interface BisnisProfile {
  namaOutlet: string;
  jenisUsaha: string;
  alamat: string;
  kota: string;
  noTeleponOutlet: string;
  bergabungSejak: string;
  paket: "Starter" | "Pro" | "Enterprise";
}

export interface NotifSetting {
  stokMenurun: boolean;
  laporanHarian: boolean;
  transaksiMasuk: boolean;
  pengingat: boolean;
}
