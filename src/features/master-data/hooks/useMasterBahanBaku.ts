import { useState } from "react";
import { Form, message } from "antd";
import { useIngredients } from "@/features/core/hooks/useIngredients";
import type { Uom } from "@/shared/types/api";
import {
  CATEGORY_MAP_TO_API,
  CATEGORY_MAP_TO_UI,
  initialBahanBakuData,
} from "@/features/master-data/data/bahanBakuData";
import type {
  BahanBakuFormValues,
  BahanBakuItem,
} from "@/features/master-data/types";

export const useMasterBahanBaku = () => {
  const [localData, setLocalData] = useState<BahanBakuItem[]>(initialBahanBakuData);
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
    createIngredient,
    deleteIngredient,
    isCreating,
  } = useIngredients({
    search: searchQuery || undefined,
    category:
      selectedKategori !== "All"
        ? CATEGORY_MAP_TO_API[selectedKategori]
        : undefined,
  });

  const rupiah = (val: number) => "Rp " + val.toLocaleString("id-ID");

  const displayData: BahanBakuItem[] =
    ingredients && ingredients.length > 0
      ? ingredients.map((ing) => ({
          id: ing.id,
          sku: ing.sku,
          nama: ing.name,
          kategori: CATEGORY_MAP_TO_UI[ing.category] || ing.category,
          satuan: ing.uom,
          hargaBeli: Number(ing.purchasePriceIdr) || 0,
          stokMinimal: Number(ing.minStock) || 0,
          pemasok: ing.supplierName || "-",
          status: "Aktif",
        }))
      : localData;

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
    } catch {
      const newItem: BahanBakuItem = {
        id: String(Date.now()),
        sku: values.sku,
        nama: values.nama,
        kategori: values.kategori,
        satuan: values.satuan,
        hargaBeli: values.hargaBeli,
        stokMinimal: values.stokMinimal,
        pemasok: values.pemasok || "-",
        status: "Aktif",
      };
      setLocalData([newItem, ...localData]);
      message.info("Disimpan secara lokal.");
    }
    setIsModalOpen(false);
    form.resetFields();
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteIngredient(id);
      message.success("Bahan baku berhasil dihapus!");
    } catch {
      setLocalData(localData.filter((item) => item.id !== id));
      message.info("Bahan baku dihapus dari tampilan.");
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

  const handleSaveEdit = (values: BahanBakuFormValues) => {
    if (!editingItem) return;
    const updatedList = displayData.map((it) =>
      it.id === editingItem.id
        ? {
            ...it,
            sku: values.sku,
            nama: values.nama,
            kategori: values.kategori,
            satuan: values.satuan,
            hargaBeli: values.hargaBeli,
            stokMinimal: values.stokMinimal,
            pemasok: values.pemasok || "-",
          }
        : it
    );
    setLocalData(updatedList);
    message.success(`Data bahan baku "${values.nama}" berhasil diperbarui!`);
    setIsEditModalOpen(false);
    setEditingItem(null);
  };

  return {
    localData,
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
    isCreating,
    rupiah,
    filteredData,
    handleAdd,
    handleDelete,
    handleOpenEdit,
    handleSaveEdit,
  };
};
