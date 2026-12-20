import { useState } from "react";
import { toast } from "sonner";
import { useIngredients } from "@/features/core/hooks/useIngredients";
import { useProducts } from "@/features/produk/hooks/useProducts";
import { formatRupiah, getMarginInfo } from "@/features/produk/utils/produkUtils";
import { getApiErrorMessage } from "@/shared/lib/apiResponse";
import type { ProductKind, RecipeLine } from "@/shared/types/api";
import type { RecipeRow } from "@/features/produk/types";

const JENIS_TO_KIND: Record<string, ProductKind> = {
  "Diracik saat order": "made_to_order",
  "Barang Jadi / Siap Jual": "finished_good",
};

export const useProdukForm = () => {
  const { ingredients } = useIngredients();
  const { createProduct, isCreating } = useProducts();

  const bahanDB = ingredients.map((ing) => ({
    sku: ing.sku,
    nama: ing.name,
    satuan: ing.uom,
    biaya:
      Number(ing.purchasePriceIdr) ||
      Number(ing.purchaseUnitCost) ||
      0,
  }));

  const [nama, setNama] = useState("");
  const [kategori, setKategori] = useState("Coffee Shop");
  const [sku, setSku] = useState("");
  const [harga, setHarga] = useState(0);
  const [jenis, setJenis] = useState("Diracik saat order");
  const [rows, setRows] = useState<RecipeRow[]>([
    { id: 1, bahanSku: "", qty: "" },
  ]);
  const [rowSeq, setRowSeq] = useState(2);

  const rupiah = (n: number) => formatRupiah(n);

  const getBahan = (skuCode: string) =>
    bahanDB.find((b) => b.sku === skuCode);

  const currentHpp = () =>
    rows.reduce((total, r) => {
      const b = getBahan(r.bahanSku);
      return total + (parseFloat(r.qty) || 0) * (b?.biaya || 0);
    }, 0);

  const addRow = () => {
    setRows([...rows, { id: rowSeq, bahanSku: bahanDB[0]?.sku || "", qty: "" }]);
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

    const recipe: RecipeLine[] = [];
    for (const row of rows) {
      const qty = parseFloat(row.qty);
      if (!qty || qty <= 0) continue;
      const foundIng = ingredients.find((i) => i.sku === row.bahanSku);
      if (!foundIng) {
        toast.error("Pilih bahan baku yang valid untuk setiap baris resep.");
        return;
      }
      recipe.push({
        componentType: "ingredient",
        componentId: foundIng.id,
        qty,
      });
    }

    const finalSku = sku || `P-${Date.now().toString().slice(-6)}`;

    try {
      await createProduct({
        name: nama,
        category: kategori,
        sku: finalSku,
        sellingPriceIdr: Math.round(Number(harga) || 0),
        kind: JENIS_TO_KIND[jenis] || "made_to_order",
        recipe: recipe.length > 0 ? recipe : undefined,
      });
      toast.success(`Menu "${nama}" berhasil disimpan ke sistem!`);
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Gagal menyimpan menu."));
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
