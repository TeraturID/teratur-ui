import { useState } from "react";
import { Form } from "antd";
import { toast } from "sonner";
import { useMe } from "@/features/core/hooks/useMe";
import { useOutlets } from "@/features/core/hooks/useOutlets";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { getApiErrorMessage } from "@/shared/lib/apiResponse";
import type { Outlet } from "@/shared/types/api";
import type {
  BisnisProfile,
  UserProfile,
} from "@/features/profile/types";
import {
  BUSINESS_TYPE_TO_API,
  isValidationError,
} from "@/features/profile/utils/profileMappers";

interface UseProfileFormsParams {
  user: UserProfile | null;
  bisnis: BisnisProfile | null;
  currentOutlet: Outlet | undefined;
}

export const useProfileForms = ({
  user,
  bisnis,
  currentOutlet,
}: UseProfileFormsParams) => {
  const { updateProfile } = useMe();
  const { updateOutlet } = useOutlets();
  const { changePassword } = useAuth();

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
      setIsEditUserOpen(false);
      toast.success("Profil akun berhasil diperbarui di server!");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Gagal memperbarui profil akun."));
    }
  };

  const saveBisnis = async (values: BisnisProfile) => {
    if (!currentOutlet) {
      toast.error("Outlet aktif tidak ditemukan.");
      return;
    }
    try {
      await updateOutlet({
        id: currentOutlet.id,
        data: {
          name: values.namaOutlet,
          address: values.alamat,
          city: values.kota,
          phone: values.noTeleponOutlet,
          businessType:
            BUSINESS_TYPE_TO_API[values.jenisUsaha] || "coffee_bakery",
        },
      });
      setIsEditBisnisOpen(false);
      toast.success("Data bisnis berhasil diperbarui!");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Gagal memperbarui data bisnis."));
    }
  };

  const savePassword = async () => {
    try {
      const values = await passForm.validateFields();
      await changePassword({
        oldPassword: values.oldPassword,
        newPassword: values.newPassword,
      });
      setIsPasswordOpen(false);
      passForm.resetFields();
      toast.success("Kata sandi berhasil diperbarui!");
    } catch (error) {
      if (isValidationError(error)) return;
      toast.error(getApiErrorMessage(error, "Gagal memperbarui kata sandi."));
    }
  };

  const openEditUser = () => {
    if (!user) return;
    userForm.setFieldsValue(user);
    setIsEditUserOpen(true);
  };

  const openEditBisnis = () => {
    if (!bisnis) return;
    bisnisForm.setFieldsValue(bisnis);
    setIsEditBisnisOpen(true);
  };

  return {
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
    saveUser,
    saveBisnis,
    savePassword,
  };
};
