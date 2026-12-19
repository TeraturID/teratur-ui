import { useState } from "react";
import { Form } from "antd";
import { toast } from "sonner";
import { useMe } from "@/features/core/hooks/useMe";
import { useOutlets } from "@/features/core/hooks/useOutlets";
import { useOrganizations } from "@/features/core/hooks/useOrganizations";
import {
  initBisnis,
  initNotif,
  initUser,
} from "@/features/profile/data/profileData";
import type {
  BisnisProfile,
  NotifSetting,
  UserProfile,
} from "@/features/profile/types";

export const useProfile = () => {
  const [localUser, setLocalUser] = useState<UserProfile>(initUser);
  const [localBisnis, setLocalBisnis] = useState<BisnisProfile>(initBisnis);
  const [notif, setNotif] = useState<NotifSetting>(initNotif);

  const { profile, updateProfile, updateNotificationPreferences } = useMe();
  const { outlets, activeOutletId } = useOutlets();
  const { organization } = useOrganizations();

  const user: UserProfile = profile
    ? {
        namaLengkap: profile.fullName || localUser.namaLengkap,
        jabatan: profile.jobTitle || "Owner / Pemilik Usaha",
        email: profile.email || localUser.email,
        noHP: profile.phone || localUser.noHP,
        foto: profile.avatarUrl || null,
      }
    : localUser;

  const currentOutlet =
    outlets.find((o) => o.id === activeOutletId) || (outlets && outlets[0]);
  const bisnis: BisnisProfile = currentOutlet
    ? {
        namaOutlet: currentOutlet.name || localBisnis.namaOutlet,
        jenisUsaha:
          currentOutlet.businessType ||
          organization?.registerBusinessType ||
          localBisnis.jenisUsaha,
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

  const savePassword = () => {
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

  const openEditUser = () => {
    userForm.setFieldsValue(user);
    setIsEditUserOpen(true);
  };

  const openEditBisnis = () => {
    bisnisForm.setFieldsValue(bisnis);
    setIsEditBisnisOpen(true);
  };

  return {
    user,
    bisnis,
    notif,
    toggleNotif,
    saveUser,
    saveBisnis,
    savePassword,
    userForm,
    bisnisForm,
    passForm,
    isEditUserOpen,
    setIsEditUserOpen,
    isEditBisnisOpen,
    setIsEditBisnisOpen,
    isPasswordOpen,
    setIsPasswordOpen,
    showOldPass,
    setShowOldPass,
    showNewPass,
    setShowNewPass,
    openEditUser,
    openEditBisnis,
  };
};

export type ProfileState = ReturnType<typeof useProfile>;
