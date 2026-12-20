import { useState } from "react";
import { Form } from "antd";
import { toast } from "sonner";
import type { Ingredient } from "@/shared/types/api";
import { getApiErrorMessage } from "@/shared/lib/apiResponse";
import type { CreateOpnamePayload } from "@/features/inventori/hooks/useOpnames";
import type {
  OpnameFormValues,
  StockOpnameItem,
} from "@/features/inventori/types";

interface Params {
  createOpname: (payload: CreateOpnamePayload) => Promise<unknown>;
  approveOpname: (id: string) => Promise<unknown>;
  rejectOpname: (id: string) => Promise<unknown>;
  ingredients: Ingredient[];
}

export const useOpnameActions = ({
  createOpname,
  approveOpname,
  rejectOpname,
  ingredients,
}: Params) => {
  const [isOpnameModalOpen, setIsOpnameModalOpen] = useState(false);
  const [opnameForm] = Form.useForm<OpnameFormValues>();

  const handleAddOpname = async (values: OpnameFormValues) => {
    const ingredient = ingredients.find((i) => i.id === values.ingredientId);
    if (!ingredient) {
      toast.error("Bahan baku yang dipilih tidak ditemukan.");
      return;
    }

    try {
      await createOpname({
        itemType: "ingredient",
        itemId: ingredient.id,
        physicalQty: Number(values.stokFisik) || 0,
        uom: ingredient.uom,
        notes: values.keterangan,
      });
      toast.success("Catatan stock opname berhasil dikirim!");
      setIsOpnameModalOpen(false);
      opnameForm.resetFields();
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Gagal menyimpan stock opname."));
    }
  };

  const handleApproveOpname = async (record: StockOpnameItem) => {
    try {
      await approveOpname(record.id);
      toast.success(`Audit opname ${record.namaBarang} disetujui.`);
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Gagal menyetujui stock opname."));
    }
  };

  const handleReauditOpname = async (record: StockOpnameItem) => {
    try {
      await rejectOpname(record.id);
      toast.success(`Audit opname ${record.namaBarang} ditolak untuk dicek ulang.`);
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Gagal menolak stock opname."));
    }
  };

  return {
    isOpnameModalOpen,
    setIsOpnameModalOpen,
    opnameForm,
    handleAddOpname,
    handleApproveOpname,
    handleReauditOpname,
  };
};
