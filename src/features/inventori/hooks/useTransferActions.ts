import { useState, type Dispatch, type SetStateAction } from "react";
import { Form } from "antd";
import { toast } from "sonner";
import type { Ingredient, Uom } from "@/shared/types/api";
import type { CreateTransferPayload } from "@/features/inventori/hooks/useTransfers";
import type { TransferFormValues, TransferItem } from "@/features/inventori/types";

interface Params {
  createTransfer: (payload: CreateTransferPayload) => Promise<unknown>;
  ingredients: Ingredient[];
  transfers: TransferItem[];
  localTransfers: TransferItem[];
  setLocalTransfers: Dispatch<SetStateAction<TransferItem[]>>;
}

export const useTransferActions = ({
  createTransfer,
  ingredients,
  transfers,
  localTransfers,
  setLocalTransfers,
}: Params) => {
  const [isTransferModalOpen, setIsTransferModalOpen] = useState(false);
  const [transferForm] = Form.useForm<TransferFormValues>();

  const handleAddTransfer = async (values: TransferFormValues) => {
    try {
      const targetIng = ingredients.find((i) =>
        i.name
          .toLowerCase()
          .includes((values.namaBarang || "").toLowerCase()),
      );
      await createTransfer({
        fromWarehouseId: values.gudangAsal || "default-from",
        toWarehouseId: values.gudangTujuan || "default-to",
        notes: `Transfer ${values.namaBarang}`,
        lines: [
          {
            itemType: "ingredient",
            itemId: targetIng?.id || "temp-id",
            qty: Number(values.jumlah) || 1,
            uom: (values.satuan as Uom) || "pcs",
          },
        ],
      });
      toast.success("Transfer stok berhasil didaftarkan ke server!");
    } catch {
      const newItem: TransferItem = {
        id: `TRF-00${transfers.length + 1}`,
        noTransfer: `TRF/20260802/0${transfers.length + 1}`,
        waktu: "Baru saja",
        gudangAsal: values.gudangAsal,
        gudangTujuan: values.gudangTujuan,
        namaBarang: values.namaBarang,
        jumlah: values.jumlah,
        satuan: values.satuan,
        petugas: "Julian Firmansyah",
        status: "Dalam Pengiriman",
      };
      setLocalTransfers([newItem, ...localTransfers]);
      toast.info("Transfer stok dicatat secara lokal.");
    }
    setIsTransferModalOpen(false);
    transferForm.resetFields();
  };

  const handleReceiveTransfer = (record: TransferItem) => {
    setLocalTransfers((prev) =>
      prev.map((t) =>
        t.id === record.id ? { ...t, status: "Selesai" } : t,
      ),
    );
    toast.success(
      `Transfer ${record.noTransfer} berhasil diselesaikan & diterima di gudang tujuan.`,
    );
  };

  const handleCancelTransfer = (record: TransferItem) => {
    setLocalTransfers((prev) =>
      prev.map((t) =>
        t.id === record.id ? { ...t, status: "Dibatalkan" } : t,
      ),
    );
    toast.error(`Transfer ${record.noTransfer} dibatalkan.`);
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
