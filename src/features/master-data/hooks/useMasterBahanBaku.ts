import { useState } from "react";
import { Form, message } from "antd";
import { useIngredients } from "@/features/core/hooks/useIngredients";
import { getApiErrorMessage } from "@/shared/lib/apiResponse";
import type { IngredientStatus, Uom } from "@/shared/types/api";
import {
  CATEGORY_MAP_TO_API,
  CATEGORY_MAP_TO_UI,
} from "@/features/master-data/data/bahanBakuData";
import type {
  BahanBakuFormValues,
  BahanBakuItem,
} from "@/features/master-data/types";

const STATUS_MAP: Record<IngredientStatus, BahanBakuItem["status"]> = {
  active: "Aktif",
  low: "Hampir Habis",
  out_of_stock: "Habis",
};

export const useMasterBahanBaku = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedKategori, setSelectedKategori] = useState<string>("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<BahanBakuItem | null>(null);
  const [form] = Form.useForm<BahanBakuFormValues>();
  const [editForm] = Form.useForm<BahanBakuFormValues>();

  const {
    ingredients,
    isLoading,
    isError,
    refetch,
    createIngredient,
    updateIngredient,
    deleteIngredient,
    isCreating,
    isUpdating,
  } = useIngredients({
    search: searchQuery || undefined,
    category:
      selectedKategori !== "All"
        ? CATEGORY_MAP_TO_API[selectedKategori]
        : undefined,
  });

  const rupiah = (val: number) => "Rp " + val.toLocaleString("id-ID");

  const displayData: BahanBakuItem[] = ingredients.map((ing) => ({
    id: ing.id,
    sku: ing.sku,
    nama: ing.name,
    kategori: CATEGORY_MAP_TO_UI[ing.category] || ing.category,
    satuan: ing.uom,
    hargaBeli: Number(ing.purchasePriceIdr) || 0,
    stokMinimal: Number(ing.minStock) || 0,
    pemasok: ing.supplierName || "-",
    status: ing.status ? STATUS_MAP[ing.status] || "Aktif" : "Aktif",
  }));

  const filteredData = displayData.filter((item) => {
    const matchSearch =
      item.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchQuery.toLowerCase());
    const matchKategori =
      selectedKategori === "All" || item.kategori === selectedKategori;
    return matchSearch && matchKategori;
  });

  const handleAdd = async (values: BahanBakuFormValues) => {
    const cat = CATEGORY_MAP_TO_API[values.kategori] || "dairy";
    try {
      await createIngredient({
        sku: values.sku,
        name: values.nama,
        category: cat,
        uom: values.satuan as Uom,
        purchasePriceIdr: values.hargaBeli,
        minStock: values.stokMinimal,
        supplierName: values.pemasok || undefined,
      });
      message.success("Bahan baku berhasil disimpan ke server!");
      setIsModalOpen(false);
      form.resetFields();
    } catch (error) {
      message.error(getApiErrorMessage(error, "Gagal menyimpan bahan baku."));
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteIngredient(id);
      message.success("Bahan baku berhasil dihapus!");
    } catch (error) {
      message.error(getApiErrorMessage(error, "Gagal menghapus bahan baku."));
    }
  };

  const handleOpenEdit = (item: BahanBakuItem) => {
    setEditingItem(item);
    editForm.setFieldsValue({
      sku: item.sku,
      nama: item.nama,
      kategori: item.kategori,
      satuan: item.satuan,
      hargaBeli: item.hargaBeli,
      stokMinimal: item.stokMinimal,
      pemasok: item.pemasok,
    });
    setIsEditModalOpen(true);
  };

  const handleSaveEdit = async (values: BahanBakuFormValues) => {
    if (!editingItem) return;
    const cat = CATEGORY_MAP_TO_API[values.kategori] || "dairy";
    try {
      await updateIngredient({
        id: editingItem.id,
        data: {
          sku: values.sku,
          name: values.nama,
          category: cat,
          uom: values.satuan as Uom,
          purchasePriceIdr: values.hargaBeli,
          minStock: values.stokMinimal,
          supplierName: values.pemasok || undefined,
        },
      });
      message.success(`Data bahan baku "${values.nama}" berhasil diperbarui!`);
      setIsEditModalOpen(false);
      setEditingItem(null);
    } catch (error) {
      message.error(getApiErrorMessage(error, "Gagal memperbarui bahan baku."));
    }
  };

  return {
    searchQuery,
    setSearchQuery,
    selectedKategori,
    setSelectedKategori,
    isModalOpen,
    setIsModalOpen,
    isEditModalOpen,
    setIsEditModalOpen,
    editingItem,
    form,
    editForm,
    isLoading,
    isError,
    refetch,
    isCreating,
    isUpdating,
    rupiah,
    filteredData,
    handleAdd,
    handleDelete,
    handleOpenEdit,
    handleSaveEdit,
  };
};
