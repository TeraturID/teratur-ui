import { useState } from "react";
import { Form, message } from "antd";
import { useProducts } from "@/features/produk/hooks/useProducts";
import { mapProductToItem } from "@/features/produk/utils/produkUtils";
import { getApiErrorMessage } from "@/shared/lib/apiResponse";
import type {
  ProductEditFormValues,
  ProductItem,
} from "@/features/produk/types";

export const useDaftarProdukTable = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedKategori, setSelectedKategori] = useState<string>("All");
  const [selectedProductForRecipe, setSelectedProductForRecipe] =
    useState<ProductItem | null>(null);
  const [isRecipeModalOpen, setIsRecipeModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductItem | null>(
    null,
  );
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editForm] = Form.useForm<ProductEditFormValues>();

  const {
    products: beProducts,
    isLoading,
    updateProduct,
    deleteProduct,
  } = useProducts();

  const displayProducts: ProductItem[] = beProducts.map(mapProductToItem);

  const rupiah = (n: number) => "Rp " + Math.round(n).toLocaleString("id-ID");

  const filteredProducts = displayProducts.filter((item) => {
    const matchSearch =
      item.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCategory =
      selectedKategori === "All" || item.kategori === selectedKategori;
    return matchSearch && matchCategory;
  });

  const categories = [
    "All",
    ...Array.from(new Set(displayProducts.map((p) => p.kategori))),
  ];

  const handleOpenRecipe = (product: ProductItem) => {
    setSelectedProductForRecipe(product);
    setIsRecipeModalOpen(true);
  };

  const handleOpenEdit = (product: ProductItem) => {
    setEditingProduct(product);
    editForm.setFieldsValue({
      nama: product.nama,
      kategori: product.kategori,
      hargaJual: product.hargaJual,
      status: product.status === "Aktif",
    });
    setIsEditModalOpen(true);
  };

  const handleSaveEdit = async (values: ProductEditFormValues) => {
    if (!editingProduct) return;
    try {
      await updateProduct({
        id: editingProduct.id,
        data: {
          name: values.nama,
          category: values.kategori,
          sellingPriceIdr: values.hargaJual,
          isActive: values.status,
        },
      });
      message.success(`Produk "${values.nama}" berhasil diperbarui!`);
      setIsEditModalOpen(false);
      setEditingProduct(null);
    } catch (error) {
      message.error(getApiErrorMessage(error, "Gagal memperbarui produk."));
    }
  };

  const handleDelete = async (id: string, nama: string) => {
    try {
      await deleteProduct(id);
      message.success(`Produk "${nama}" berhasil dihapus.`);
    } catch (error) {
      message.error(getApiErrorMessage(error, "Gagal menghapus produk."));
    }
  };

  const totalMenu = displayProducts.length;
  const activeCount = displayProducts.filter(
    (p) => p.status === "Aktif",
  ).length;
  const categoryCount = new Set(displayProducts.map((p) => p.kategori)).size;
  const topCategory =
    displayProducts.length > 0
      ? Object.entries(
          displayProducts.reduce<Record<string, number>>((acc, p) => {
            acc[p.kategori] = (acc[p.kategori] || 0) + 1;
            return acc;
          }, {}),
        ).sort((a, b) => b[1] - a[1])[0]?.[0] || "-"
      : "-";

  return {
    searchQuery,
    setSearchQuery,
    selectedKategori,
    setSelectedKategori,
    selectedProductForRecipe,
    isRecipeModalOpen,
    setIsRecipeModalOpen,
    isEditModalOpen,
    setIsEditModalOpen,
    editForm,
    isLoading,
    displayProducts,
    rupiah,
    filteredProducts,
    categories,
    handleOpenRecipe,
    handleOpenEdit,
    handleSaveEdit,
    handleDelete,
    totalMenu,
    activeCount,
    categoryCount,
    topCategory,
  };
};
