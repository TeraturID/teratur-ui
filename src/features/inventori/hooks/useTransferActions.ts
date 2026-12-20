import { useState } from "react";
import { Form } from "antd";
import { toast } from "sonner";
import type { Ingredient } from "@/shared/types/api";
import { getApiErrorMessage } from "@/shared/lib/apiResponse";
import type { CreateTransferPayload } from "@/features/inventori/hooks/useTransfers";
import type { TransferFormValues, TransferItem } from "@/features/inventori/types";

interface Params {
  createTransfer: (payload: CreateTransferPayload) => Promise<unknown>;
  receiveTransfer: (id: string) => Promise<unknown>;
  cancelTransfer: (id: string) => Promise<unknown>;
  ingredients: Ingredient[];
}

export const useTransferActions = ({
  createTransfer,
  receiveTransfer,
  cancelTransfer,
  ingredients,
}: Params) => {
  const [isTransferModalOpen, setIsTransferModalOpen] = useState(false);
  const [transferForm] = Form.useForm<TransferFormValues>();

  const handleAddTransfer = async (values: TransferFormValues) => {
    const ingredient = ingredients.find((i) => i.id === values.ingredientId);
    if (!ingredient) {
      toast.error("Bahan baku yang dipilih tidak ditemukan.");
      return;
    }

    try {
      await createTransfer({
        fromWarehouseId: values.fromWarehouseId,
        toWarehouseId: values.toWarehouseId,
        notes: values.catatan?.trim() || `Transfer ${ingredient.name}`,
        lines: [
          {
            itemType: "ingredient",
            itemId: ingredient.id,
            qty: Number(values.jumlah) || 0,
            uom: ingredient.uom,
          },
        ],
      });
      toast.success("Transfer stok berhasil didaftarkan ke server!");
      setIsTransferModalOpen(false);
      transferForm.resetFields();
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Gagal membuat transfer stok."));
    }
  };

  const handleReceiveTransfer = async (record: TransferItem) => {
    try {
      await receiveTransfer(record.id);
      toast.success(
        `Transfer ${record.noTransfer} berhasil diselesaikan & diterima di gudang tujuan.`,
      );
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Gagal menerima transfer stok."));
    }
  };

  const handleCancelTransfer = async (record: TransferItem) => {
    try {
      await cancelTransfer(record.id);
      toast.success(`Transfer ${record.noTransfer} dibatalkan.`);
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Gagal membatalkan transfer stok."));
    }
  };

  return {
    isTransferModalOpen,
    setIsTransferModalOpen,
    transferForm,
    handleAddTransfer,
    handleReceiveTransfer,
    handleCancelTransfer,
  };
};
