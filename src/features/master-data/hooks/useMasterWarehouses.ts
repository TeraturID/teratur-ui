import { useState } from "react";
import { Form, message } from "antd";
import { useWarehouses } from "@/features/master-data/hooks/useWarehouses";
import { getApiErrorMessage } from "@/shared/lib/apiResponse";
import type {
  WarehouseFormValues,
  WarehouseItem,
} from "@/features/master-data/types";

export const useMasterWarehouses = () => {
  const [search, setSearch] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<WarehouseItem | null>(null);
  const [addForm] = Form.useForm<WarehouseFormValues>();
  const [editForm] = Form.useForm<WarehouseFormValues>();

  const {
    warehouses: beWarehouses,
    isLoadingWarehouses,
    warehousesError,
    refetchWarehouses,
    hasActiveOutlet,
    createWarehouse,
    isCreatingWarehouse,
    updateWarehouse,
    isUpdatingWarehouse,
  } = useWarehouses();

  const displayData: WarehouseItem[] = beWarehouses.map((w) => ({
    id: w.id,
    name: w.name,
    code: w.code,
    isDefault: Boolean(w.isDefault),
  }));

  const filteredWarehouses = displayData.filter(
    (w) =>
      w.name.toLowerCase().includes(search.toLowerCase()) ||
      w.code.toLowerCase().includes(search.toLowerCase()),
  );

  const handleCreate = async (values: WarehouseFormValues) => {
    try {
      await createWarehouse({
        name: values.name,
        code: values.code,
        isDefault: Boolean(values.isDefault),
      });
      message.success(`Gudang "${values.name}" berhasil ditambahkan.`);
      setIsAddModalOpen(false);
      addForm.resetFields();
    } catch (error) {
      message.error(getApiErrorMessage(error, "Gagal menambahkan gudang."));
    }
  };

  const handleUpdate = async (values: WarehouseFormValues) => {
    if (!editingItem) return;
    try {
      await updateWarehouse({
        id: editingItem.id,
        data: {
          name: values.name,
          code: values.code,
          isDefault: Boolean(values.isDefault),
        },
      });
      message.success(`Data gudang "${values.name}" berhasil diperbarui.`);
      setIsEditModalOpen(false);
      setEditingItem(null);
    } catch (error) {
      message.error(getApiErrorMessage(error, "Gagal memperbarui gudang."));
    }
  };

  const handleOpenEdit = (w: WarehouseItem) => {
    setEditingItem(w);
    editForm.setFieldsValue({
      name: w.name,
      code: w.code,
      isDefault: w.isDefault,
    });
    setIsEditModalOpen(true);
  };

  return {
    search,
    setSearch,
    isAddModalOpen,
    setIsAddModalOpen,
    isEditModalOpen,
    setIsEditModalOpen,
    editingItem,
    addForm,
    editForm,
    filteredWarehouses,
    isLoading: isLoadingWarehouses,
    isCreating: isCreatingWarehouse,
    isUpdating: isUpdatingWarehouse,
    isError: Boolean(warehousesError),
    errorMessage: warehousesError
      ? getApiErrorMessage(warehousesError, "Gagal memuat data gudang.")
      : null,
    hasActiveOutlet,
    onRetry: () => refetchWarehouses(),
    handleCreate,
    handleUpdate,
    handleOpenEdit,
  };
};
