import { useState } from "react";
import { Form, message } from "antd";
import { useSuppliers } from "@/features/master-data/hooks/useSuppliers";
import { DEFAULT_SUPPLIERS } from "@/features/master-data/data/suppliersData";
import type {
  SupplierFormValues,
  SupplierItem,
} from "@/features/master-data/types";

export const useMasterSuppliers = () => {
  const [suppliers, setSuppliers] = useState<SupplierItem[]>(DEFAULT_SUPPLIERS);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<SupplierItem | null>(null);
  const [addForm] = Form.useForm<SupplierFormValues>();
  const [editForm] = Form.useForm<SupplierFormValues>();

  const { suppliers: beSuppliers, isLoadingSuppliers } = useSuppliers();

  const displayData: SupplierItem[] =
    beSuppliers && beSuppliers.length > 0
      ? beSuppliers.map((s) => ({
          id: s.id,
          name: s.name,
          picName: s.phone ? "PIC Vendor" : "-",
          phone: s.phone || "-",
          email: s.email || "-",
          address: "Gudang Distribusi Mitra",
          category: "Bahan Baku & Suplai",
          leadTimeDays: 2,
          paymentTerms: "Sesuai Kontrak",
          status: s.isActive !== false ? "Aktif" : "Nonaktif",
          notes: s.notes || "-",
        }))
      : suppliers;

  const filteredSuppliers = displayData.filter((sup) => {
    const matchSearch =
      sup.name.toLowerCase().includes(search.toLowerCase()) ||
      sup.picName.toLowerCase().includes(search.toLowerCase()) ||
      sup.phone.includes(search) ||
      sup.email.toLowerCase().includes(search.toLowerCase());
    const matchCat = categoryFilter === "All" || sup.category === categoryFilter;
    return matchSearch && matchCat;
  });

  const categories = [
    "All",
    ...Array.from(new Set(displayData.map((s) => s.category))),
  ];

  const handleCreateSupplier = (values: SupplierFormValues) => {
    const newItem: SupplierItem = {
      id: `SUP-${Date.now().toString().slice(-4)}`,
      name: values.name,
      picName: values.picName || "PIC Vendor",
      phone: values.phone || "-",
      email: values.email || "-",
      address: values.address || "-",
      category: values.category || "Bahan Baku & Suplai",
      leadTimeDays: Number(values.leadTimeDays) || 2,
      paymentTerms: values.paymentTerms || "Tempo 14 Hari",
      status: "Aktif",
      notes: values.notes || "",
    };
    setSuppliers([newItem, ...suppliers]);
    message.success(`Supplier "${values.name}" berhasil ditambahkan.`);
    setIsAddModalOpen(false);
    addForm.resetFields();
  };

  const handleUpdateSupplier = (values: SupplierFormValues) => {
    if (!editingItem) return;
    setSuppliers(
      suppliers.map((s) =>
        s.id === editingItem.id
          ? {
              ...s,
              name: values.name,
              picName: values.picName as string,
              phone: values.phone as string,
              email: values.email as string,
              address: values.address as string,
              category: values.category as string,
              leadTimeDays: values.leadTimeDays as number,
              paymentTerms: values.paymentTerms as string,
              notes: values.notes,
            }
          : s
      )
    );
    message.success(`Data supplier "${values.name}" berhasil diperbarui.`);
    setIsEditModalOpen(false);
    setEditingItem(null);
  };

  const handleDelete = (id: string, name: string) => {
    setSuppliers(suppliers.filter((s) => s.id !== id));
    message.success(`Supplier "${name}" telah dihapus.`);
  };

  const handleOpenEdit = (s: SupplierItem) => {
    setEditingItem(s);
    editForm.setFieldsValue(s);
    setIsEditModalOpen(true);
  };

  return {
    search,
    setSearch,
    categoryFilter,
    setCategoryFilter,
    isAddModalOpen,
    setIsAddModalOpen,
    isEditModalOpen,
    setIsEditModalOpen,
    editingItem,
    addForm,
    editForm,
    isLoadingSuppliers,
    displayData,
    filteredSuppliers,
    categories,
    handleCreateSupplier,
    handleUpdateSupplier,
    handleDelete,
    handleOpenEdit,
  };
};
