import { useState } from "react";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/shared/lib/apiResponse";
import type { Ingredient } from "@/shared/types/api";
import type { DashboardRecordWastePayload } from "./useDashboard";
import type { WasteReason } from "../types";

interface UseWasteFormParams {
  ingredients: Ingredient[];
  recordWaste: (payload: DashboardRecordWastePayload) => Promise<unknown>;
  isRecordingWaste: boolean;
  onRecorded: () => void;
}

export const useWasteForm = ({
  ingredients,
  recordWaste,
  isRecordingWaste,
  onRecorded,
}: UseWasteFormParams) => {
  const [wasteItemId, setWasteItemId] = useState<string>("");
  const [wasteQty, setWasteQty] = useState<string>("");
  const [wasteReason, setWasteReason] = useState<WasteReason>("expired");

  const submitWaste = () => {
    const qty = parseFloat(wasteQty);
    if (!wasteItemId || !Number.isFinite(qty) || qty <= 0) {
      toast.error("Pilih bahan baku dan masukkan jumlah waste yang valid");
      return;
    }
    const ingredient = ingredients.find((i) => i.id === wasteItemId);
    if (!ingredient) {
      toast.error("Bahan baku tidak ditemukan");
      return;
    }
    recordWaste({
      itemType: "ingredient",
      itemId: wasteItemId,
      qty,
      uom: ingredient.uom,
      reason: wasteReason,
    })
      .then(() => {
        toast.success("Data waste berhasil dicatat!");
        onRecorded();
        setWasteItemId("");
        setWasteQty("");
      })
      .catch((err: unknown) => {
        toast.error(getApiErrorMessage(err, "Gagal mencatat waste"));
      });
  };

  return {
    wasteItemId,
    setWasteItemId,
    wasteQty,
    setWasteQty,
    wasteReason,
    setWasteReason,
    submitWaste,
    isRecordingWaste,
  };
};
