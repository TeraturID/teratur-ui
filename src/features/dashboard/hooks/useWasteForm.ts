import { useState } from "react";
import { toast } from "sonner";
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
  const [wasteNotes, setWasteNotes] = useState<string>("");

  const submitWaste = () => {
    if (!wasteItemId || !wasteQty) {
      toast.error("Pilih bahan baku dan masukkan jumlah waste");
      return;
    }
    recordWaste({
      itemType: "ingredient",
      itemId: wasteItemId,
      qty: parseFloat(wasteQty),
      uom: ingredients.find((i) => i.id === wasteItemId)?.uom ?? "kg",
      reason: wasteReason,
    })
      .then(() => {
        toast.success("Data waste berhasil dicatat!");
        onRecorded();
        setWasteItemId("");
        setWasteQty("");
        setWasteNotes("");
      })
      .catch((err: unknown) => {
        const msg =
          err instanceof Error ? err.message : "Gagal mencatat waste";
        toast.error(msg);
      });
  };

  return {
    wasteItemId,
    setWasteItemId,
    wasteQty,
    setWasteQty,
    wasteReason,
    setWasteReason,
    wasteNotes,
    setWasteNotes,
    submitWaste,
    isRecordingWaste,
  };
};
