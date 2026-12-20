import { useState } from "react";
import { Form, message } from "antd";
import dayjs from "dayjs";
import type {
  CreateExpensePayload,
  UpdateExpensePayload,
} from "@/features/pengeluaran/hooks/useExpenses";
import { buildExpensePayload } from "@/features/pengeluaran/utils/mappers";
import { getApiErrorMessage } from "@/shared/lib/apiResponse";
import type {
  PengeluaranFormValues,
  PengeluaranItem,
} from "@/features/pengeluaran/types";

interface UsePengeluaranModalParams {
  createExpense: (payload: CreateExpensePayload) => Promise<unknown>;
  updateExpense: (args: {
    id: string;
    data: UpdateExpensePayload;
  }) => Promise<unknown>;
}

export const usePengeluaranModal = ({
  createExpense,
  updateExpense,
}: UsePengeluaranModalParams) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form] = Form.useForm<PengeluaranFormValues>();
  const [calcTotal, setCalcTotal] = useState<number>(0);
  const [previewItem, setPreviewItem] = useState<PengeluaranItem | null>(null);

  const openManualModal = (fields: Partial<PengeluaranFormValues>) => {
    form.resetFields();
    form.setFieldsValue(fields);
    setIsModalOpen(true);
  };

  const handleOpenManual = () => {
    setEditingId(null);
    setCalcTotal(0);
    openManualModal({
      tanggal: dayjs(),
      statusBayar: "Lunas",
      metodeBayar: "Tunai",
      jumlah: 1,
      hargaSatuan: 0,
    });
  };

  const handleOpenEdit = (item: PengeluaranItem) => {
    setEditingId(item.id);
    setCalcTotal(item.totalHarga);
    openManualModal({
      tanggal: dayjs(item.tanggal),
      kategori: item.kategori,
      namaBarang: item.namaBarang,
      jumlah: item.jumlah,
      satuan: item.satuan,
      hargaSatuan: item.hargaSatuan,
      pemasok: item.pemasok === "-" ? "" : item.pemasok,
      metodeBayar: item.metodeBayar,
      statusBayar: item.statusBayar,
      catatan: item.catatan,
    });
  };

  const handleFormValuesChange = (
    _: unknown,
    allValues: PengeluaranFormValues,
  ) => {
    const qty = Number(allValues.jumlah) || 0;
    const price = Number(allValues.hargaSatuan) || 0;
    setCalcTotal(qty * price);
  };

  const handleFinish = async (values: PengeluaranFormValues) => {
    setIsSaving(true);
    try {
      const payload = buildExpensePayload(values);
      if (editingId) {
        await updateExpense({ id: editingId, data: payload });
        message.success("Catatan pengeluaran berhasil diperbarui!");
      } else {
        await createExpense(payload);
        message.success("Catatan pengeluaran manual berhasil disimpan!");
      }
      setIsModalOpen(false);
      setEditingId(null);
      form.resetFields();
    } catch (error) {
      message.error(
        getApiErrorMessage(
          error,
          "Gagal menyimpan pengeluaran. Periksa koneksi server.",
        ),
      );
    } finally {
      setIsSaving(false);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    form.resetFields();
  };

  return {
    isModalOpen,
    isSaving,
    editingId,
    form,
    calcTotal,
    previewItem,
    setPreviewItem,
    handleOpenManual,
    handleOpenEdit,
    handleFormValuesChange,
    handleFinish,
    closeModal,
  };
};

export type PengeluaranModalState = ReturnType<typeof usePengeluaranModal>;
