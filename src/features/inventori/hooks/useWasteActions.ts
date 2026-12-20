import { useState } from "react";
import { Form } from "antd";
import { toast } from "sonner";
import type { Ingredient } from "@/shared/types/api";
import { getApiErrorMessage } from "@/shared/lib/apiResponse";
import type { RecordWastePayload } from "@/features/inventori/hooks/useWastes";
import type { WasteFormValues, WasteItem } from "@/features/inventori/types";

interface Params {
  recordWaste: (payload: RecordWastePayload) => Promise<unknown>;
  ingredients: Ingredient[];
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

export const useWasteActions = ({ recordWaste, ingredients }: Params) => {
  const [isWasteModalOpen, setIsWasteModalOpen] = useState(false);
  const [wasteForm] = Form.useForm<WasteFormValues>();

  const handleAddWaste = async (values: WasteFormValues) => {
    const ingredient = ingredients.find((i) => i.id === values.ingredientId);
    if (!ingredient) {
      toast.error("Bahan baku yang dipilih tidak ditemukan.");
      return;
    }

    try {
      await recordWaste({
        itemType: "ingredient",
        itemId: ingredient.id,
        qty: Number(values.jumlah) || 0,
        uom: ingredient.uom,
        reason: REASON_TO_API_MAP[values.alasan] || "damaged",
        lossIdr: Math.round(Number(values.kerugianRp) || 0),
      });
      toast.success("Barang rusak/kadaluwarsa berhasil dicatat ke sistem!");
      setIsWasteModalOpen(false);
      wasteForm.resetFields();
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Gagal mencatat waste."));
    }
  };

  return {
    isWasteModalOpen,
    setIsWasteModalOpen,
    wasteForm,
    handleAddWaste,
  };
};
