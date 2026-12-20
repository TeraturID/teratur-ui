import { useState } from "react";
import { Form, message } from "antd";
import { useSuppliers } from "@/features/master-data/hooks/useSuppliers";
import { getApiErrorMessage } from "@/shared/lib/apiResponse";
import type {
  SupplierFormValues,
  SupplierItem,
} from "@/features/master-data/types";

export const useMasterSuppliers = () => {
  const [search, setSearch] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<SupplierItem | null>(null);
  const [addForm] = Form.useForm<SupplierFormValues>();
  const [editForm] = Form.useForm<SupplierFormValues>();

  const {
    suppliers: beSuppliers,
    isLoadingSuppliers,
    suppliersError,
    refetchSuppliers,
    createSupplier,
    updateSupplier,
    deleteSupplier,
  } = useSuppliers();

  const displayData: SupplierItem[] = beSuppliers.map((s) => ({
    id: s.id,
    name: s.name,
    phone: s.phone || "-",
    email: s.email || "-",
    notes: s.notes || "-",
    status: s.isActive !== false ? "Aktif" : "Nonaktif",
  }));

  const filteredSuppliers = displayData.filter((sup) => {
    const query = search.toLowerCase();
    return (
      sup.name.toLowerCase().includes(query) ||
      sup.phone.toLowerCase().includes(query) ||
      sup.email.toLowerCase().includes(query) ||
      sup.notes.toLowerCase().includes(query)
    );
  });

  const handleCreateSupplier = async (values: SupplierFormValues) => {
    try {
      await createSupplier({
        name: values.name,
        phone: values.phone || undefined,
        email: values.email || undefined,
        notes: values.notes || undefined,
      });
      message.success(`Supplier "${values.name}" berhasil ditambahkan.`);
      setIsAddModalOpen(false);
      addForm.resetFields();
    } catch (error) {
      message.error(getApiErrorMessage(error, "Gagal menambahkan supplier."));
    }
  };

  const handleUpdateSupplier = async (values: SupplierFormValues) => {
    if (!editingItem) return;
    try {
      await updateSupplier({
        id: editingItem.id,
        data: {
          name: values.name,
          phone: values.phone || undefined,
          email: values.email || undefined,
          notes: values.notes || undefined,
        },
      });
      message.success(`Data supplier "${values.name}" berhasil diperbarui.`);
      setIsEditModalOpen(false);
      setEditingItem(null);
    } catch (error) {
      message.error(getApiErrorMessage(error, "Gagal memperbarui supplier."));
    }
  };

  const handleDelete = async (id: string, name: string) => {
    try {
      await deleteSupplier(id);
      message.success(`Supplier "${name}" telah dihapus.`);
    } catch (error) {
      message.error(getApiErrorMessage(error, "Gagal menghapus supplier."));
    }
  };

  const handleOpenEdit = (s: SupplierItem) => {
    setEditingItem(s);
    editForm.setFieldsValue({
      name: s.name,
      phone: s.phone === "-" ? "" : s.phone,
      email: s.email === "-" ? "" : s.email,
      notes: s.notes === "-" ? "" : s.notes,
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
    isLoadingSuppliers,
    isError: Boolean(suppliersError),
    errorMessage: suppliersError
      ? getApiErrorMessage(suppliersError, "Gagal memuat data supplier.")
      : null,
    refetchSuppliers,
    displayData,
    filteredSuppliers,
    handleCreateSupplier,
    handleUpdateSupplier,
    handleDelete,
    handleOpenEdit,
  };
};
