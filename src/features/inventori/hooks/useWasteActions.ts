import { useState, type Dispatch, type SetStateAction } from "react";
import { Form } from "antd";
import { toast } from "sonner";
import type { Ingredient, Uom } from "@/shared/types/api";
import type { RecordWastePayload } from "@/features/inventori/hooks/useWastes";
import type { WasteFormValues, WasteItem } from "@/features/inventori/types";

interface Params {
  recordWaste: (payload: RecordWastePayload) => Promise<unknown>;
  ingredients: Ingredient[];
  wastes: WasteItem[];
  localWastes: WasteItem[];
  setLocalWastes: Dispatch<SetStateAction<WasteItem[]>>;
}

const REASON_TO_API_MAP: Record<
  WasteItem["alasan"],
  "expired" | "damaged" | "trial_fail" | "lost"
> = {
  Kadaluwarsa: "expired",
  "Rusak / Pecah": "damaged",
  "Hasil Trial/Gagal": "trial_fail",
  Hilang: "lost",
};

export const useWasteActions = ({
  recordWaste,
  ingredients,
  wastes,
  localWastes,
  setLocalWastes,
}: Params) => {
  const [isWasteModalOpen, setIsWasteModalOpen] = useState(false);
  const [wasteForm] = Form.useForm<WasteFormValues>();

  const handleAddWaste = async (values: WasteFormValues) => {
    try {
      const targetIng = ingredients.find((i) =>
        i.name
          .toLowerCase()
          .includes((values.namaBarang || "").toLowerCase()),
      );
      await recordWaste({
        itemType: "ingredient",
        itemId: targetIng?.id || "temp-waste-id",
        qty: Number(values.jumlah) || 1,
        uom: (values.satuan as Uom) || "pcs",
        reason: REASON_TO_API_MAP[values.alasan] || "damaged",
        lossIdr: Number(values.kerugianRp) || 0,
      });
      toast.success(
        "Barang rusak/kadaluwarsa berhasil dicatat ke sistem!",
      );
    } catch {
      const newItem: WasteItem = {
        id: `WST-00${wastes.length + 1}`,
        tanggal: "Hari ini",
        namaBarang: values.namaBarang,
        jumlah: values.jumlah,
        satuan: values.satuan,
        alasan: values.alasan,
        kerugianRp: values.kerugianRp,
        petugas: "Julian Firmansyah",
      };
      setLocalWastes([newItem, ...localWastes]);
      toast.info("Data waste disimpan secara lokal.");
    }
    setIsWasteModalOpen(false);
    wasteForm.resetFields();
  };

  return {
    isWasteModalOpen,
    setIsWasteModalOpen,
    wasteForm,
    handleAddWaste,
  };
};
