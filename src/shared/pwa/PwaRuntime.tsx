import React, { useEffect } from "react";
import { toast } from "sonner";
import { usePwaInstall } from "./usePwaInstall";

export const PwaRuntime: React.FC = () => {
  usePwaInstall();

  useEffect(() => {
    const handleOffline = () => {
      toast.warning("Anda sedang offline", {
        description:
          "Halaman yang pernah dibuka tetap dapat diakses dari perangkat ini.",
        duration: 5000,
      });
    };
    const handleOnline = () => {
      toast.success("Koneksi kembali tersedia", {
        description: "Anda kembali terhubung ke internet.",
        duration: 4000,
      });
    };

    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);
    return () => {
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
    };
  }, []);

  return null;
};
