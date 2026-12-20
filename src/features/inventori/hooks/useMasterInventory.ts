import { useState } from "react";
import { Form, message } from "antd";
import { useInventory } from "@/features/inventori/hooks/useInventory";
import { mapApiInventoryItem } from "@/features/inventori/utils/inventoryMappers";
import { getApiErrorMessage } from "@/shared/lib/apiResponse";
import type { ItemType } from "@/shared/types/api";
import type {
  InventoryItem,
  StockAdjustmentFormValues,
} from "@/features/inventori/types";

export const useMasterInventory = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTipe, setSelectedTipe] = useState<string>("All");
  const [isStockModalOpen, setIsStockModalOpen] = useState(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
  const [historyItem, setHistoryItem] = useState<InventoryItem | null>(null);
  const [form] = Form.useForm<StockAdjustmentFormValues>();

  const itemTypeParam: ItemType | undefined =
    selectedTipe === "Bahan Baku"
      ? "ingredient"
      : selectedTipe === "Barang Jadi / Produk"
        ? "finished_good"
        : undefined;

  const {
    inventory: beInventory,
    isLoading,
    isError,
    createAdjustment,
    isCreatingAdjustment,
  } = useInventory({
    search: searchQuery || undefined,
    itemType: itemTypeParam,
  });

  const displayInventory: InventoryItem[] = beInventory.map(
    mapApiInventoryItem,
  );

  const filteredInventory = displayInventory.filter((item) => {
    const matchSearch =
      item.namaBarang.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchQuery.toLowerCase());
    const matchTipe = selectedTipe === "All" || item.tipe === selectedTipe;
    return matchSearch && matchTipe;
  });

  const handleStockAdjustment = async (values: StockAdjustmentFormValues) => {
    const targetItem = displayInventory.find((i) => i.sku === values.sku);
    if (!targetItem) {
      message.error("Barang inventaris yang dipilih tidak ditemukan.");
      return;
    }
    const direction = values.jenis === "MASUK" ? "in" : "out";

    try {
      await createAdjustment({
        itemType:
          targetItem.tipe === "Bahan Baku" ? "ingredient" : "finished_good",
        itemId: targetItem.id,
        direction,
        qty: Number(values.jumlah) || 1,
        notes: values.catatan,
      });
      message.success("Adjustment stok berhasil disimpan ke server!");
      setIsStockModalOpen(false);
      form.resetFields();
    } catch (error) {
      message.error(
        getApiErrorMessage(error, "Gagal menyimpan adjustment stok."),
      );
    }
  };

  const openAdjustment = (item: InventoryItem) => {
    form.setFieldsValue({ sku: item.sku });
    setIsStockModalOpen(true);
  };

  const openHistory = (item: InventoryItem) => {
    setHistoryItem(item);
    setIsHistoryModalOpen(true);
  };

  return {
    displayInventory,
    filteredInventory,
    isLoading,
    isError,
    isCreatingAdjustment,
    searchQuery,
    setSearchQuery,
    selectedTipe,
    setSelectedTipe,
    isStockModalOpen,
    setIsStockModalOpen,
    isHistoryModalOpen,
    setIsHistoryModalOpen,
    historyItem,
    form,
    handleStockAdjustment,
    openAdjustment,
    openHistory,
  };
};
