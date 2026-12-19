import React from "react";
import { Bell } from "lucide-react";
import { Switch } from "antd";
import { ProfileSection } from "@/features/profile/components/ProfileSection";
import type { NotifSetting } from "@/features/profile/types";

interface NotificationPreferencesSectionProps {
  notif: NotifSetting;
  onToggle: (key: keyof NotifSetting) => void;
}

const NOTIF_ITEMS: Array<{
  key: keyof NotifSetting;
  label: string;
  desc: string;
}> = [
  {
    key: "stokMenurun",
    label: "Peringatan Stok Menipis",
    desc: "Notifikasi ketika stok bahan baku mendekati batas minimum",
  },
  {
    key: "laporanHarian",
    label: "Ringkasan Laporan Harian",
    desc: "Rekap penjualan & pengeluaran dikirim setiap akhir hari",
  },
  {
    key: "transaksiMasuk",
    label: "Notifikasi Transaksi Baru",
    desc: "Alert real-time setiap ada transaksi penjualan baru",
  },
  {
    key: "pengingat",
    label: "Pengingat Pembayaran Tertunda",
    desc: "Ingatkan ketika ada pengeluaran yang belum lunas",
  },
];

export const NotificationPreferencesSection: React.FC<
  NotificationPreferencesSectionProps
> = ({ notif, onToggle }) => (
  <ProfileSection
    icon={<Bell className="w-4 h-4" />}
    title="Preferensi Notifikasi"
    subtitle="Atur notifikasi yang ingin kamu terima"
  >
    <div className="space-y-4">
      {NOTIF_ITEMS.map((item) => (
        <div
          key={item.key}
          className="flex items-center justify-between gap-4 p-3.5 bg-[#F8FAFC] rounded-xl border border-[#E9EDF3]"
        >
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#1E293B]">{item.label}</p>
            <p className="text-xs text-[#94A3B8] mt-0.5 leading-relaxed">
              {item.desc}
            </p>
          </div>
          <Switch
            checked={notif[item.key]}
            onChange={() => onToggle(item.key)}
            style={{ backgroundColor: notif[item.key] ? "#84C163" : undefined }}
            className="shrink-0"
          />
        </div>
      ))}
    </div>
  </ProfileSection>
);
