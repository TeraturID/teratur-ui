import { useState } from "react";
import { Form, message } from "antd";
import { useInventory } from "@/features/inventori/hooks/useInventory";
import { INITIAL_INVENTORY } from "@/features/inventori/data/masterInventory";
import { mapApiInventoryItem } from "@/features/inventori/utils/inventoryMappers";
import type { ItemType } from "@/shared/types/api";
import type {
  InventoryItem,
  InventoryStockStatus,
  StockAdjustmentFormValues,
} from "@/features/inventori/types";

export const useMasterInventory = () => {
  const [localInventory, setLocalInventory] =
    useState<InventoryItem[]>(INITIAL_INVENTORY);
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
    createAdjustment,
    isCreatingAdjustment,
  } = useInventory({
    search: searchQuery || undefined,
    itemType: itemTypeParam,
  });

  const displayInventory: InventoryItem[] =
    beInventory && beInventory.length > 0
      ? beInventory.map(mapApiInventoryItem)
      : localInventory;

  const filteredInventory = displayInventory.filter((item) => {
    const matchSearch =
      item.namaBarang.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchQuery.toLowerCase());
    const matchTipe = selectedTipe === "All" || item.tipe === selectedTipe;
    return matchSearch && matchTipe;
  });

  const handleStockAdjustment = async (values: StockAdjustmentFormValues) => {
    const targetItem = displayInventory.find((i) => i.sku === values.sku);
    const direction = values.jenis === "MASUK" ? "in" : "out";

    try {
      if (targetItem) {
        await createAdjustment({
          itemType:
            targetItem.tipe === "Bahan Baku" ? "ingredient" : "finished_good",
          itemId: targetItem.id,
          direction,
          qty: Number(values.jumlah) || 1,
          notes: values.catatan,
        });
        message.success("Adjustment stok berhasil disimpan ke server!");
      }
    } catch {
      const updated = localInventory.map((item) => {
        if (item.sku === values.sku) {
          const newStok =
            values.jenis === "MASUK"
              ? item.stokFisik + values.jumlah
              : Math.max(0, item.stokFisik - values.jumlah);
          let newStatus: InventoryStockStatus = "Aman";
          if (newStok === 0) newStatus = "Kritis / Habis";
          else if (newStok <= item.stokMinimum) newStatus = "Menipis";

          return {
            ...item,
            stokFisik: newStok,
            stokTersedia: newStok,
            statusStok: newStatus,
          };
        }
        return item;
      });
      setLocalInventory(updated);
      message.info("Penyesuaian stok disimpan secara lokal.");
    }

    setIsStockModalOpen(false);
    form.resetFields();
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
