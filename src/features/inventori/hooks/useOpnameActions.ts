import { useState, type Dispatch, type SetStateAction } from "react";
import { Form } from "antd";
import { toast } from "sonner";
import type { Ingredient, Uom } from "@/shared/types/api";
import type { CreateOpnamePayload } from "@/features/inventori/hooks/useOpnames";
import type {
  OpnameFormValues,
  StockOpnameItem,
} from "@/features/inventori/types";

interface Params {
  createOpname: (payload: CreateOpnamePayload) => Promise<unknown>;
  ingredients: Ingredient[];
  opnames: StockOpnameItem[];
  localOpnames: StockOpnameItem[];
  setLocalOpnames: Dispatch<SetStateAction<StockOpnameItem[]>>;
}

export const useOpnameActions = ({
  createOpname,
  ingredients,
  opnames,
  localOpnames,
  setLocalOpnames,
}: Params) => {
  const [isOpnameModalOpen, setIsOpnameModalOpen] = useState(false);
  const [opnameForm] = Form.useForm<OpnameFormValues>();

  const handleAddOpname = async (values: OpnameFormValues) => {
    const selisih = values.stokFisik - values.stokSistem;
    try {
      const targetIng = ingredients.find(
        (i) =>
          i.sku === values.kodeBarang ||
          i.name
            .toLowerCase()
            .includes((values.namaBarang || "").toLowerCase()),
      );
      await createOpname({
        itemType: "ingredient",
        itemId: targetIng?.id || "temp-ing-id",
        physicalQty: Number(values.stokFisik) || 0,
        uom: (values.satuan as Uom) || "pcs",
        notes: values.keterangan,
      });
      toast.success("Catatan stock opname berhasil dikirim!");
    } catch {
      const newItem: StockOpnameItem = {
        id: `SO-00${opnames.length + 1}`,
        tanggal: "Hari ini",
        kodeBarang: values.kodeBarang,
        namaBarang: values.namaBarang,
        stokSistem: values.stokSistem,
        stokFisik: values.stokFisik,
        selisih,
        satuan: values.satuan,
        keterangan: values.keterangan || "-",
        petugas: "Julian Firmansyah",
        status: "Pending Review",
      };
      setLocalOpnames([newItem, ...localOpnames]);
      toast.info("Stock opname dicatat secara lokal.");
    }
    setIsOpnameModalOpen(false);
    opnameForm.resetFields();
  };

  const handleApproveOpname = (record: StockOpnameItem) => {
    setLocalOpnames((prev) =>
      prev.map((o) =>
        o.id === record.id ? { ...o, status: "Disetujui" } : o,
      ),
    );
    toast.success(
      `Audit opname ${record.namaBarang} disetujui Store Manager.`,
    );
  };

  const handleReauditOpname = (record: StockOpnameItem) => {
    setLocalOpnames((prev) =>
      prev.map((o) =>
        o.id === record.id ? { ...o, status: "Disetujui" } : o,
      ),
    );
    toast.info(
      `Audit opname ${record.namaBarang} ditandai butuh cek ulang.`,
    );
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
