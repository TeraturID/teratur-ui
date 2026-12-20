import { useState } from "react";
import { Modal } from "antd";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { useMe, useMySessions } from "@/features/core/hooks/useMe";
import { getApiErrorMessage } from "@/shared/lib/apiResponse";
import { ROUTES } from "@/shared/constants/routes";
import type { NotifSetting } from "@/features/profile/types";

const EMPTY_NOTIF: NotifSetting = {
  stokMenurun: false,
  laporanHarian: false,
  transaksiMasuk: false,
  pengingat: false,
};

interface UseProfileSecurityParams {
  serverNotif: NotifSetting | null;
  email?: string;
}

export const useProfileSecurity = ({
  serverNotif,
  email,
}: UseProfileSecurityParams) => {
  const navigate = useNavigate();
  const [notifOverride, setNotifOverride] = useState<NotifSetting | null>(null);

  const {
    updateNotificationPreferences,
    disableAccount,
    isDisablingAccount,
  } = useMe();
  const {
    sessions,
    isLoadingSessions,
    revokeSession,
    isRevokingSession,
  } = useMySessions();

  const notif = notifOverride ?? serverNotif ?? EMPTY_NOTIF;

  const toggleNotif = async (key: keyof NotifSetting) => {
    const previousOverride = notifOverride;
    const updated = { ...notif, [key]: !notif[key] };
    setNotifOverride(updated);
    try {
      await updateNotificationPreferences({
        lowStock: updated.stokMenurun,
        dailyReport: updated.laporanHarian,
        newTransaction: updated.transaksiMasuk,
        unpaidReminder: updated.pengingat,
      });
    } catch (error) {
      setNotifOverride(previousOverride);
      toast.error(
        getApiErrorMessage(error, "Gagal memperbarui preferensi notifikasi."),
      );
    }
  };

  const handleRevokeSession = async (sessionId: string) => {
    try {
      await revokeSession(sessionId);
      toast.success("Sesi berhasil dicabut.");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Gagal mencabut sesi."));
    }
  };

  const handleDisableAccount = () => {
    if (!email) return;
    Modal.confirm({
      title: "Nonaktifkan Akun?",
      content: `Akun ${email} akan dinonaktifkan dan semua sesi login dicabut. Tindakan ini tidak dapat dibatalkan.`,
      okText: "Nonaktifkan Akun",
      okButtonProps: { danger: true },
      cancelText: "Batal",
      onOk: async () => {
        try {
          await disableAccount({ confirmEmail: email });
          toast.success("Akun berhasil dinonaktifkan.");
          navigate(ROUTES.AUTH.LOGIN);
        } catch (error) {
          toast.error(
            getApiErrorMessage(error, "Gagal menonaktifkan akun."),
          );
          throw error;
        }
      },
    });
  };

  return {
    notif,
    toggleNotif,
    sessions,
    isLoadingSessions,
    isRevokingSession,
    isDisablingAccount,
    handleRevokeSession,
    handleDisableAccount,
  };
};
