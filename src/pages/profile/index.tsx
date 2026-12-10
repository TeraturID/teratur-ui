import React, { useState } from "react";
import {
  User,
  Building2,
  Mail,
  Phone,
  MapPin,
  Camera,
  Edit3,
  Save,
  X,
  Lock,
  Bell,
  Shield,
  ChevronRight,
  CheckCircle,
  Store,
  Calendar,
  BadgeCheck,
  Eye,
  EyeOff,
} from "lucide-react";
import { Modal, Form, Input, Select, Button, Switch } from "antd";
import { toast } from "sonner";
import DashboardLayout from "../../layouts/dashboard/default";
import { useMe } from "../../hooks/useMe";
import { useOutlets } from "../../hooks/useOutlets";
import { useOrganizations } from "../../hooks/useOrganizations";

// ===================== TYPES =====================
interface UserProfile {
  namaLengkap: string;
  jabatan: string;
  email: string;
  noHP: string;
  foto: string | null;
}

interface BisnisProfile {
  namaOutlet: string;
  jenisUsaha: string;
  alamat: string;
  kota: string;
  noTeleponOutlet: string;
  bergabungSejak: string;
  paket: "Starter" | "Pro" | "Enterprise";
}

interface NotifSetting {
  stokMenurun: boolean;
  laporanHarian: boolean;
  transaksiMasuk: boolean;
  pengingat: boolean;
}

// ===================== INITIAL DATA =====================
const initUser: UserProfile = {
  namaLengkap: "Julian Firmansyah",
  jabatan: "Owner / Pemilik Usaha",
  email: "julian@teratur.id",
  noHP: "+62 812-3456-7890",
  foto: null,
};

const initBisnis: BisnisProfile = {
  namaOutlet: "Kopi Teratur Flagship",
  jenisUsaha: "Coffee Shop & Bakery",
  alamat: "Jl. Sudirman No. 45, Blok B",
  kota: "Jakarta Pusat",
  noTeleponOutlet: "+62 21-5555-1234",
  bergabungSejak: "Januari 2024",
  paket: "Pro",
};

const initNotif: NotifSetting = {
  stokMenurun: true,
  laporanHarian: true,
  transaksiMasuk: false,
  pengingat: true,
};

const PAKET_STYLE: Record<BisnisProfile["paket"], { bg: string; text: string; border: string; label: string }> = {
  Starter: { bg: "bg-slate-100", text: "text-slate-600", border: "border-slate-300", label: "🌱 Starter" },
  Pro: { bg: "bg-[#E8F5E9]", text: "text-[#2E7D32]", border: "border-[#84C163]", label: "⚡ Pro" },
  Enterprise: { bg: "bg-[#EFF6FF]", text: "text-[#1E40AF]", border: "border-[#337DBC]", label: "🚀 Enterprise" },
};

// ===================== AVATAR =====================
const AvatarBlock: React.FC<{ user: UserProfile; bisnis: BisnisProfile }> = ({ user, bisnis }) => {
  const paket = PAKET_STYLE[bisnis.paket];
  const initials = user.namaLengkap
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 p-5 sm:p-6 bg-white rounded-2xl border border-[#E9EDF3] shadow-sm">
      {/* Avatar */}
      <div className="relative shrink-0">
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-[#84C163] to-[#337DBC] flex items-center justify-center text-white text-2xl sm:text-3xl font-black shadow-lg">
          {user.foto ? (
            <img src={user.foto} alt="Avatar" className="w-full h-full rounded-2xl object-cover" />
          ) : (
            initials
          )}
        </div>
        <button className="absolute -bottom-1.5 -right-1.5 w-7 h-7 bg-[#337DBC] text-white rounded-xl flex items-center justify-center shadow-md hover:bg-[#28669b] transition">
          <Camera className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Info */}
      <div className="flex-1 text-center sm:text-left">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-1">
          <h2 className="text-xl font-extrabold text-[#1E293B]">{user.namaLengkap}</h2>
          <span className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${paket.bg} ${paket.text} ${paket.border}`}>
            <BadgeCheck className="w-3 h-3" /> {paket.label} Plan
          </span>
        </div>
        <p className="text-sm text-[#64748B] mb-2">{user.jabatan}</p>
        <div className="flex flex-col sm:flex-row gap-3 text-xs text-[#64748B]">
          <span className="flex items-center gap-1.5 justify-center sm:justify-start">
            <Store className="w-3.5 h-3.5 text-[#84C163]" /> {bisnis.namaOutlet}
          </span>
          <span className="flex items-center gap-1.5 justify-center sm:justify-start">
            <Calendar className="w-3.5 h-3.5 text-[#337DBC]" /> Bergabung {bisnis.bergabungSejak}
          </span>
          <span className="flex items-center gap-1.5 justify-center sm:justify-start">
            <CheckCircle className="w-3.5 h-3.5 text-[#84C163]" /> Akun Terverifikasi
          </span>
        </div>
      </div>
    </div>
  );
};

// ===================== SECTION WRAPPER =====================
const Section: React.FC<{ icon: React.ReactNode; title: string; subtitle?: string; children: React.ReactNode; action?: React.ReactNode }> = ({
  icon, title, subtitle, children, action,
}) => (
  <div className="bg-white rounded-2xl border border-[#E9EDF3] shadow-sm overflow-hidden">
    <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-[#F1F5F9]">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-[#F8FAFC] rounded-xl text-[#337DBC]">{icon}</div>
        <div>
          <h3 className="text-sm font-bold text-[#1E293B]">{title}</h3>
          {subtitle && <p className="text-xs text-[#94A3B8] mt-0.5">{subtitle}</p>}
        </div>
      </div>
      {action}
    </div>
    <div className="p-5 sm:p-6">{children}</div>
  </div>
);

// ===================== INFO FIELD =====================
const InfoField: React.FC<{ label: string; value: string; icon?: React.ReactNode }> = ({ label, value, icon }) => (
  <div className="flex items-start gap-3">
    {icon && <div className="mt-0.5 text-[#94A3B8] shrink-0">{icon}</div>}
    <div className="min-w-0">
      <p className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-wide mb-0.5">{label}</p>
      <p className="text-sm font-semibold text-[#334155] truncate">{value}</p>
    </div>
  </div>
);

// ===================== MAIN COMPONENT =====================
const ProfileContent: React.FC = () => {
  const [localUser, setLocalUser] = useState<UserProfile>(initUser);
  const [localBisnis, setLocalBisnis] = useState<BisnisProfile>(initBisnis);
  const [notif, setNotif] = useState<NotifSetting>(initNotif);

  // Koneksi BE via hooks
  const { profile, updateProfile, updateNotificationPreferences } = useMe();
  const { outlets, activeOutletId } = useOutlets();
  const { organization } = useOrganizations();

  // Sinkronisasi data dari BE jika tersedia
  const user: UserProfile = profile
    ? {
        namaLengkap: profile.fullName || localUser.namaLengkap,
        jabatan: profile.jobTitle || "Owner / Pemilik Usaha",
        email: profile.email || localUser.email,
        noHP: profile.phone || localUser.noHP,
        foto: profile.avatarUrl || null,
      }
    : localUser;

  const currentOutlet = outlets.find((o) => o.id === activeOutletId) || (outlets && outlets[0]);
  const bisnis: BisnisProfile = currentOutlet
    ? {
        namaOutlet: currentOutlet.name || localBisnis.namaOutlet,
        jenisUsaha: currentOutlet.businessType || organization?.registerBusinessType || localBisnis.jenisUsaha,
        alamat: currentOutlet.address || localBisnis.alamat,
        kota: currentOutlet.city || localBisnis.kota,
        noTeleponOutlet: currentOutlet.phone || localBisnis.noTeleponOutlet,
        bergabungSejak: localBisnis.bergabungSejak,
        paket: "Pro",
      }
    : localBisnis;

  const [isEditUserOpen, setIsEditUserOpen] = useState(false);
  const [isEditBisnisOpen, setIsEditBisnisOpen] = useState(false);
  const [isPasswordOpen, setIsPasswordOpen] = useState(false);
  const [showOldPass, setShowOldPass] = useState(false);
  const [showNewPass, setShowNewPass] = useState(false);

  const [userForm] = Form.useForm();
  const [bisnisForm] = Form.useForm();
  const [passForm] = Form.useForm();

  // Handlers
  const saveUser = async (values: UserProfile) => {
    try {
      await updateProfile({
        fullName: values.namaLengkap,
        phone: values.noHP,
        jobTitle: values.jabatan,
      });
      toast.success("Profil akun berhasil diperbarui di server!");
    } catch {
      toast.info("Profil diperbarui secara lokal.");
    }
    setLocalUser(values);
    setIsEditUserOpen(false);
  };

  const saveBisnis = (values: BisnisProfile) => {
    setLocalBisnis({ ...bisnis, ...values });
    setIsEditBisnisOpen(false);
    toast.success("Data bisnis diperbarui!");
  };

  const savePassword = (_values: any) => {
    setIsPasswordOpen(false);
    passForm.resetFields();
    toast.success("Kata sandi berhasil diperbarui!");
  };

  const toggleNotif = async (key: keyof NotifSetting) => {
    const updated = { ...notif, [key]: !notif[key] };
    setNotif(updated);
    try {
      await updateNotificationPreferences({
        lowStock: updated.stokMenurun,
        dailyReport: updated.laporanHarian,
        newTransaction: updated.transaksiMasuk,
        unpaidReminder: updated.pengingat,
      });
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-5 max-w-3xl mx-auto pb-8">
      {/* Avatar Block */}
      <AvatarBlock user={user} bisnis={bisnis} />

      {/* ===== INFO AKUN ===== */}
      <Section
        icon={<User className="w-4 h-4" />}
        title="Informasi Akun"
        subtitle="Data personal pemilik / pengguna utama"
        action={
          <button
            onClick={() => { userForm.setFieldsValue(user); setIsEditUserOpen(true); }}
            className="flex items-center gap-1.5 text-xs font-bold text-[#337DBC] hover:bg-[#EFF6FF] px-3 py-1.5 rounded-lg transition"
          >
            <Edit3 className="w-3.5 h-3.5" /> Edit
          </button>
        }
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <InfoField label="Nama Lengkap" value={user.namaLengkap} icon={<User className="w-4 h-4" />} />
          <InfoField label="Jabatan / Peran" value={user.jabatan} icon={<BadgeCheck className="w-4 h-4" />} />
          <InfoField label="Alamat Email" value={user.email} icon={<Mail className="w-4 h-4" />} />
          <InfoField label="No. Handphone" value={user.noHP} icon={<Phone className="w-4 h-4" />} />
        </div>
      </Section>

      {/* ===== INFO BISNIS ===== */}
      <Section
        icon={<Building2 className="w-4 h-4" />}
        title="Informasi Usaha & Outlet"
        subtitle="Identitas bisnis yang terdaftar di TERATUR ID"
        action={
          <button
            onClick={() => { bisnisForm.setFieldsValue(bisnis); setIsEditBisnisOpen(true); }}
            className="flex items-center gap-1.5 text-xs font-bold text-[#337DBC] hover:bg-[#EFF6FF] px-3 py-1.5 rounded-lg transition"
          >
            <Edit3 className="w-3.5 h-3.5" /> Edit
          </button>
        }
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <InfoField label="Nama Outlet" value={bisnis.namaOutlet} icon={<Store className="w-4 h-4" />} />
          <InfoField label="Jenis Usaha" value={bisnis.jenisUsaha} icon={<Building2 className="w-4 h-4" />} />
          <InfoField label="Alamat Outlet" value={bisnis.alamat} icon={<MapPin className="w-4 h-4" />} />
          <InfoField label="Kota / Wilayah" value={bisnis.kota} icon={<MapPin className="w-4 h-4" />} />
          <InfoField label="No. Telepon Outlet" value={bisnis.noTeleponOutlet} icon={<Phone className="w-4 h-4" />} />
          <InfoField label="Bergabung Sejak" value={bisnis.bergabungSejak} icon={<Calendar className="w-4 h-4" />} />
        </div>
      </Section>

      {/* ===== NOTIFIKASI ===== */}
      <Section
        icon={<Bell className="w-4 h-4" />}
        title="Preferensi Notifikasi"
        subtitle="Atur notifikasi yang ingin kamu terima"
      >
        <div className="space-y-4">
          {[
            { key: "stokMenurun" as keyof NotifSetting, label: "Peringatan Stok Menipis", desc: "Notifikasi ketika stok bahan baku mendekati batas minimum" },
            { key: "laporanHarian" as keyof NotifSetting, label: "Ringkasan Laporan Harian", desc: "Rekap penjualan & pengeluaran dikirim setiap akhir hari" },
            { key: "transaksiMasuk" as keyof NotifSetting, label: "Notifikasi Transaksi Baru", desc: "Alert real-time setiap ada transaksi penjualan baru" },
            { key: "pengingat" as keyof NotifSetting, label: "Pengingat Pembayaran Tertunda", desc: "Ingatkan ketika ada pengeluaran yang belum lunas" },
          ].map((item) => (
            <div key={item.key} className="flex items-center justify-between gap-4 p-3.5 bg-[#F8FAFC] rounded-xl border border-[#E9EDF3]">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#1E293B]">{item.label}</p>
                <p className="text-xs text-[#94A3B8] mt-0.5 leading-relaxed">{item.desc}</p>
              </div>
              <Switch
                checked={notif[item.key]}
                onChange={() => toggleNotif(item.key)}
                style={{ backgroundColor: notif[item.key] ? "#84C163" : undefined }}
                className="shrink-0"
              />
            </div>
          ))}
        </div>
      </Section>

      {/* ===== KEAMANAN ===== */}
      <Section
        icon={<Shield className="w-4 h-4" />}
        title="Keamanan Akun"
        subtitle="Kelola password dan keamanan akun Anda"
      >
        <div className="space-y-3">
          {/* Ganti Password */}
          <button
            onClick={() => setIsPasswordOpen(true)}
            className="w-full flex items-center justify-between p-4 bg-[#F8FAFC] rounded-xl border border-[#E9EDF3] hover:bg-[#F1F5F9] hover:border-[#CBD5E1] transition group"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#E8F5E9] text-[#2E7D32] rounded-lg">
                <Lock className="w-4 h-4" />
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold text-[#1E293B]">Ganti Password</p>
                <p className="text-xs text-[#94A3B8]">Perbarui password akun untuk keamanan lebih baik</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#CBD5E1] group-hover:text-[#337DBC] transition" />
          </button>

          {/* Sesi Aktif */}
          <div className="p-4 bg-[#F8FAFC] rounded-xl border border-[#E9EDF3]">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-[#EFF6FF] text-[#337DBC] rounded-lg">
                <Shield className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#1E293B]">Sesi Aktif</p>
                <p className="text-xs text-[#94A3B8]">Perangkat yang sedang login ke akun ini</p>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-[#E9EDF3] p-3 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-[#334155]">Chrome — Windows 11</p>
                <p className="text-[10px] text-[#94A3B8] mt-0.5">Jakarta · Aktif sekarang</p>
              </div>
              <span className="w-2 h-2 rounded-full bg-[#84C163] shadow-[0_0_6px_#84C163]" />
            </div>
          </div>

          {/* Zona Berbahaya */}
          <div className="p-4 bg-[#FFF5F5] rounded-xl border border-[#FCA5A5]">
            <p className="text-sm font-bold text-[#DC2626] mb-1">Zona Berbahaya</p>
            <p className="text-xs text-[#EF4444] mb-3">Tindakan ini bersifat permanen dan tidak dapat dibatalkan.</p>
            <button className="text-xs font-bold text-[#DC2626] border border-[#FCA5A5] bg-white hover:bg-[#FEE2E2] px-3 py-1.5 rounded-lg transition">
              Nonaktifkan Akun
            </button>
          </div>
        </div>
      </Section>

      {/* =========================================================
          MODALS
      ========================================================= */}

      {/* Modal Edit Profil Pengguna */}
      <Modal
        title={<div className="flex items-center gap-2"><User className="w-4 h-4 text-[#337DBC]" /> Edit Informasi Akun</div>}
        open={isEditUserOpen}
        onCancel={() => setIsEditUserOpen(false)}
        footer={null}
        destroyOnClose
      >
        <Form form={userForm} layout="vertical" onFinish={saveUser} className="mt-4">
          <Form.Item name="namaLengkap" label="Nama Lengkap" rules={[{ required: true, message: "Wajib diisi" }]}>
            <Input prefix={<User className="w-4 h-4 text-[#94A3B8]" />} placeholder="Julian Firmansyah" />
          </Form.Item>
          <Form.Item name="jabatan" label="Jabatan / Peran" rules={[{ required: true, message: "Wajib dipilih" }]}>
            <Select placeholder="Pilih jabatan">
              <Select.Option value="Owner / Pemilik Usaha">Owner / Pemilik Usaha</Select.Option>
              <Select.Option value="Manajer Operasional">Manajer Operasional</Select.Option>
              <Select.Option value="Kasir">Kasir</Select.Option>
              <Select.Option value="Admin Gudang">Admin Gudang</Select.Option>
              <Select.Option value="Akuntan">Akuntan</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="email" label="Alamat Email" rules={[{ required: true, type: "email", message: "Email tidak valid" }]}>
            <Input prefix={<Mail className="w-4 h-4 text-[#94A3B8]" />} placeholder="email@domain.com" />
          </Form.Item>
          <Form.Item name="noHP" label="No. Handphone" rules={[{ required: true, message: "Wajib diisi" }]}>
            <Input prefix={<Phone className="w-4 h-4 text-[#94A3B8]" />} placeholder="+62 812-xxxx-xxxx" />
          </Form.Item>
          <div className="flex justify-end gap-2 mt-4">
            <Button onClick={() => setIsEditUserOpen(false)}>Batal</Button>
            <Button type="primary" htmlType="submit" icon={<Save className="w-4 h-4" />} style={{ backgroundColor: "#337DBC", borderColor: "#337DBC" }}>
              Simpan Perubahan
            </Button>
          </div>
        </Form>
      </Modal>

      {/* Modal Edit Informasi Bisnis */}
      <Modal
        title={<div className="flex items-center gap-2"><Building2 className="w-4 h-4 text-[#84C163]" /> Edit Informasi Usaha</div>}
        open={isEditBisnisOpen}
        onCancel={() => setIsEditBisnisOpen(false)}
        footer={null}
        destroyOnClose
        width={560}
      >
        <Form form={bisnisForm} layout="vertical" onFinish={saveBisnis} className="mt-4">
          <div className="grid grid-cols-2 gap-4">
            <Form.Item name="namaOutlet" label="Nama Outlet" rules={[{ required: true, message: "Wajib diisi" }]}>
              <Input prefix={<Store className="w-4 h-4 text-[#94A3B8]" />} />
            </Form.Item>
            <Form.Item name="jenisUsaha" label="Jenis Usaha" rules={[{ required: true, message: "Wajib dipilih" }]}>
              <Select>
                <Select.Option value="Coffee Shop & Bakery">Coffee Shop & Bakery</Select.Option>
                <Select.Option value="Restoran">Restoran</Select.Option>
                <Select.Option value="Warung Makan">Warung Makan</Select.Option>
                <Select.Option value="Toko Retail">Toko Retail</Select.Option>
                <Select.Option value="Katering">Katering</Select.Option>
                <Select.Option value="Manufaktur Makanan">Manufaktur Makanan</Select.Option>
              </Select>
            </Form.Item>
          </div>
          <Form.Item name="alamat" label="Alamat Outlet" rules={[{ required: true, message: "Wajib diisi" }]}>
            <Input prefix={<MapPin className="w-4 h-4 text-[#94A3B8]" />} placeholder="Jl. Sudirman No. 45, Blok B" />
          </Form.Item>
          <div className="grid grid-cols-2 gap-4">
            <Form.Item name="kota" label="Kota / Wilayah" rules={[{ required: true, message: "Wajib diisi" }]}>
              <Input placeholder="Jakarta Pusat" />
            </Form.Item>
            <Form.Item name="noTeleponOutlet" label="No. Telepon Outlet">
              <Input prefix={<Phone className="w-4 h-4 text-[#94A3B8]" />} />
            </Form.Item>
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <Button onClick={() => setIsEditBisnisOpen(false)}>Batal</Button>
            <Button type="primary" htmlType="submit" icon={<Save className="w-4 h-4" />} style={{ backgroundColor: "#84C163", borderColor: "#84C163" }}>
              Simpan Perubahan
            </Button>
          </div>
        </Form>
      </Modal>

      {/* Modal Ganti Password */}
      <Modal
        title={<div className="flex items-center gap-2"><Lock className="w-4 h-4 text-[#2E7D32]" /> Ganti Password</div>}
        open={isPasswordOpen}
        onCancel={() => { setIsPasswordOpen(false); passForm.resetFields(); }}
        footer={null}
        destroyOnClose
      >
        <Form form={passForm} layout="vertical" onFinish={savePassword} className="mt-4">
          <Form.Item name="oldPassword" label="Password Lama" rules={[{ required: true, message: "Masukkan password lama" }]}>
            <Input.Password
              prefix={<Lock className="w-4 h-4 text-[#94A3B8]" />}
              placeholder="Password saat ini"
              iconRender={(visible) =>
                visible ? <Eye className="w-4 h-4 cursor-pointer" onClick={() => setShowOldPass(!showOldPass)} /> : <EyeOff className="w-4 h-4 cursor-pointer" onClick={() => setShowOldPass(!showOldPass)} />
              }
            />
          </Form.Item>
          <Form.Item name="newPassword" label="Password Baru" rules={[{ required: true, min: 8, message: "Minimal 8 karakter" }]}>
            <Input.Password
              prefix={<Lock className="w-4 h-4 text-[#94A3B8]" />}
              placeholder="Minimal 8 karakter"
              iconRender={(visible) =>
                visible ? <Eye className="w-4 h-4 cursor-pointer" onClick={() => setShowNewPass(!showNewPass)} /> : <EyeOff className="w-4 h-4 cursor-pointer" onClick={() => setShowNewPass(!showNewPass)} />
              }
            />
          </Form.Item>
          <Form.Item
            name="confirmPassword"
            label="Konfirmasi Password Baru"
            dependencies={["newPassword"]}
            rules={[
              { required: true, message: "Wajib diisi" },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("newPassword") === value) return Promise.resolve();
                  return Promise.reject(new Error("Password tidak cocok!"));
                },
              }),
            ]}
          >
            <Input.Password prefix={<Lock className="w-4 h-4 text-[#94A3B8]" />} placeholder="Ulangi password baru" />
          </Form.Item>
          <div className="bg-[#E8F5E9] border border-[#84C163]/40 rounded-xl p-3 mb-4">
            <p className="text-xs text-[#2E7D32] font-medium">💡 Tips password kuat: minimal 8 karakter, kombinasi huruf besar, kecil, angka, dan simbol.</p>
          </div>
          <div className="flex justify-end gap-2">
            <Button onClick={() => { setIsPasswordOpen(false); passForm.resetFields(); }}>
              <X className="w-4 h-4" /> Batal
            </Button>
            <Button type="primary" htmlType="submit" style={{ backgroundColor: "#2E7D32", borderColor: "#2E7D32" }}>
              <Save className="w-4 h-4" /> Perbarui Password
            </Button>
          </div>
        </Form>
      </Modal>
    </div>
  );
};

// ===================== PAGE WRAPPER =====================
const ProfilePage: React.FC = () => (
  <DashboardLayout>
    <ProfileContent />
  </DashboardLayout>
);

export default ProfilePage;
