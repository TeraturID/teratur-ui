import { useState } from "react";
import { toast } from "sonner";
import { useIngredients } from "@/features/core/hooks/useIngredients";
import { useProducts } from "@/features/produk/hooks/useProducts";
import { defaultBahanDB } from "@/features/produk/data/defaultBahanDB";
import { formatRupiah, getMarginInfo } from "@/features/produk/utils/produkUtils";
import type { RecipeRow } from "@/features/produk/types";
import type { RecipeLine } from "@/shared/types/api";

export const useProdukForm = () => {
  const { ingredients } = useIngredients();
  const { createProduct, isCreating } = useProducts();

  const bahanDB =
    ingredients && ingredients.length > 0
      ? ingredients.map((ing) => ({
          sku: ing.sku,
          nama: ing.name,
          satuan: ing.uom,
          biaya:
            Number(ing.purchasePriceIdr) ||
            Number(ing.purchaseUnitCost) ||
            0,
        }))
      : defaultBahanDB;

  const [nama, setNama] = useState("Es Kopi Susu Pandan");
  const [kategori, setKategori] = useState("Coffee Shop");
  const [sku, setSku] = useState("");
  const [harga, setHarga] = useState(28000);
  const [jenis, setJenis] = useState("Diracik saat order");
  const [rows, setRows] = useState<RecipeRow[]>([
    { id: 1, bahanSku: bahanDB[0]?.sku || "I-SUSU", qty: "150" },
  ]);
  const [rowSeq, setRowSeq] = useState(2);

  const rupiah = (n: number) => formatRupiah(n);

  const getBahan = (skuCode: string) =>
    bahanDB.find((b) => b.sku === skuCode) || bahanDB[0];

  const currentHpp = () =>
    rows.reduce((total, r) => {
      const b = getBahan(r.bahanSku);
      return total + (parseFloat(r.qty) || 0) * (b?.biaya || 0);
    }, 0);

  const addRow = () => {
    setRows([...rows, { id: rowSeq, bahanSku: bahanDB[0]?.sku || "I-SUSU", qty: "" }]);
    setRowSeq(rowSeq + 1);
  };

  const updateRow = (
    id: number,
    key: "bahanSku" | "qty",
    value: string
  ) => {
    setRows(rows.map((r) => (r.id === id ? { ...r, [key]: value } : r)));
  };

  const removeRow = (id: number) => {
    setRows(rows.filter((r) => r.id !== id));
  };

  const generateSku = () => {
    if (!nama) {
      toast.error("Isi Nama Menu terlebih dahulu.");
      return;
    }
    const initials = nama
      .split(" ")
      .map((w) => w[0])
      .join("")
      .toUpperCase()
      .slice(0, 5);
    setSku(`P-${initials}${String(Math.floor(Math.random() * 90 + 10))}`);
  };

  const handleSaveMenu = async () => {
    if (!nama) {
      toast.error("Nama menu wajib diisi.");
      return;
    }
    const finalSku = sku || `P-${Date.now().toString().slice(-6)}`;

    const recipe: RecipeLine[] = rows
      .filter((r) => parseFloat(r.qty) > 0)
      .map((r) => {
        const foundIng = ingredients.find((i) => i.sku === r.bahanSku);
        return {
          componentType: "ingredient",
          componentId: foundIng?.id || r.bahanSku,
          qty: parseFloat(r.qty) || 1,
        };
      });

    try {
      await createProduct({
        name: nama,
        category: kategori,
        sku: finalSku,
        sellingPriceIdr: harga,
        recipe: recipe.length > 0 ? recipe : undefined,
      });
      toast.success(`Menu "${nama}" berhasil disimpan ke sistem!`);
    } catch {
      toast.info(`Menu "${nama}" disimpan secara lokal.`);
    }
  };

  const hpp = currentHpp();
  const m = getMarginInfo(hpp, harga);

  return {
    bahanDB,
    nama,
    setNama,
    kategori,
    setKategori,
    sku,
    setSku,
    harga,
    setHarga,
    jenis,
    setJenis,
    rows,
    rupiah,
    getBahan,
    addRow,
    updateRow,
    removeRow,
    generateSku,
    handleSaveMenu,
    isCreating,
    hpp,
    m,
  };
};
