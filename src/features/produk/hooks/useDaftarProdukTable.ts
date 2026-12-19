import { useState } from "react";
import { Form, message } from "antd";
import { useProducts } from "@/features/produk/hooks/useProducts";
import { DEFAULT_PRODUCTS } from "@/features/produk/data/defaultProducts";
import { mapProductToItem } from "@/features/produk/utils/produkUtils";
import type {
  MockProductItem,
  ProductEditFormValues,
} from "@/features/produk/types";

export const useDaftarProdukTable = () => {
  const [productList, setProductList] =
    useState<MockProductItem[]>(DEFAULT_PRODUCTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedKategori, setSelectedKategori] = useState<string>("All");
  const [selectedProductForRecipe, setSelectedProductForRecipe] =
    useState<MockProductItem | null>(null);
  const [isRecipeModalOpen, setIsRecipeModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] =
    useState<MockProductItem | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editForm] = Form.useForm<ProductEditFormValues>();

  const { products: beProducts, isLoading } = useProducts();

  const displayProducts: MockProductItem[] =
    beProducts && beProducts.length > 0
      ? beProducts.map(mapProductToItem)
      : productList;

  const rupiah = (n: number) =>
    "Rp " + Math.round(n).toLocaleString("id-ID");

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

  const handleOpenRecipe = (product: MockProductItem) => {
    setSelectedProductForRecipe(product);
    setIsRecipeModalOpen(true);
  };

  const handleOpenEdit = (product: MockProductItem) => {
    setEditingProduct(product);
    editForm.setFieldsValue({
      nama: product.nama,
      kategori: product.kategori,
      hargaJual: product.hargaJual,
      status: product.status === "Aktif",
    });
    setIsEditModalOpen(true);
  };

  const handleSaveEdit = (values: ProductEditFormValues) => {
    if (!editingProduct) return;
    const updated = displayProducts.map((item) =>
      item.id === editingProduct.id
        ? {
            ...item,
            nama: values.nama,
            kategori: values.kategori,
            hargaJual: values.hargaJual,
            status: values.status
              ? ("Aktif" as const)
              : ("Nonaktif" as const),
            marginPersen:
              values.hargaJual > 0
                ? Math.round(
                    ((values.hargaJual - item.hppEstimasi) / values.hargaJual) *
                      1000
                  ) / 10
                : 0,
          }
        : item
    );
    setProductList(updated);
    message.success(`Produk "${values.nama}" berhasil diperbarui!`);
    setIsEditModalOpen(false);
    setEditingProduct(null);
  };

  const handleDelete = (id: string, nama: string) => {
    setProductList(productList.filter((p) => p.id !== id));
    message.success(`Produk "${nama}" berhasil dihapus.`);
  };

  const totalMenu = filteredProducts.length;
  const avgMargin =
    totalMenu > 0
      ? Math.round(
          filteredProducts.reduce((acc, p) => acc + p.marginPersen, 0) /
            totalMenu
        )
      : 0;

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
    avgMargin,
  };
};
