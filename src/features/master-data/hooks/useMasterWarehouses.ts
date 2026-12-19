import { useState } from "react";
import { Form, message } from "antd";
import { DEFAULT_WAREHOUSES } from "@/features/master-data/data/warehousesData";
import type {
  WarehouseFormValues,
  WarehouseItem,
} from "@/features/master-data/types";

export const useMasterWarehouses = () => {
  const [warehouses, setWarehouses] =
    useState<WarehouseItem[]>(DEFAULT_WAREHOUSES);
  const [search, setSearch] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<WarehouseItem | null>(null);
  const [addForm] = Form.useForm<WarehouseFormValues>();
  const [editForm] = Form.useForm<WarehouseFormValues>();

  const filteredWarehouses = warehouses.filter(
    (w) =>
      w.name.toLowerCase().includes(search.toLowerCase()) ||
      w.code.toLowerCase().includes(search.toLowerCase()) ||
      w.picName.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreate = (values: WarehouseFormValues) => {
    const newItem: WarehouseItem = {
      id: `WH-0${warehouses.length + 1}`,
      name: values.name,
      code: values.code || `GUD-0${warehouses.length + 1}`,
      type: values.type || "Central Dry Storage",
      location: values.location || "Outlet Teratur",
      picName: values.picName || "Store Manager",
      temperature: values.temperature || "Suhu Ruang",
      capacityUsedPercent: Number(values.capacityUsedPercent) || 30,
      totalSku: Number(values.totalSku) || 10,
      status: "Aktif",
      notes: values.notes || "",
    };
    setWarehouses([...warehouses, newItem]);
    message.success(`Gudang "${values.name}" berhasil ditambahkan.`);
    setIsAddModalOpen(false);
    addForm.resetFields();
  };

  const handleUpdate = (values: WarehouseFormValues) => {
    if (!editingItem) return;
    setWarehouses(
      warehouses.map((w) =>
        w.id === editingItem.id
          ? {
              ...w,
              name: values.name,
              code: values.code as string,
              type: values.type as WarehouseItem["type"],
              location: values.location as string,
              picName: values.picName as string,
              temperature: values.temperature,
              capacityUsedPercent: values.capacityUsedPercent as number,
              notes: values.notes,
            }
          : w
      )
    );
    message.success(`Data gudang "${values.name}" berhasil diperbarui.`);
    setIsEditModalOpen(false);
    setEditingItem(null);
  };

  const handleDelete = (id: string, name: string) => {
    setWarehouses(warehouses.filter((w) => w.id !== id));
    message.success(`Gudang "${name}" berhasil dihapus.`);
  };

  const handleOpenEdit = (w: WarehouseItem) => {
    setEditingItem(w);
    editForm.setFieldsValue(w);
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
    handleCreate,
    handleUpdate,
    handleDelete,
    handleOpenEdit,
  };
};
