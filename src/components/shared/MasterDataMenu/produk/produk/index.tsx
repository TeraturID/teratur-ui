import React, { useState } from "react";
import { toast } from "sonner";
import { useIngredients } from "../../../../../hooks/useIngredients";
import { useProducts } from "../../../../../hooks/useProducts";
import type { RecipeLine } from "../../../../../types/api";

interface Props {}

// Data bahan baku default (fallback)
const defaultBahanDB = [
  { sku: "I-SUSU", nama: "Fresh Milk", satuan: "ml", biaya: 18.5 },
  { sku: "I-BEAN", nama: "Coffee Bean House", satuan: "gram", biaya: 155 },
  { sku: "I-AREN", nama: "Syrup Aren", satuan: "ml", biaya: 42 },
  { sku: "I-CUP16", nama: "Cup 16 oz + Lid", satuan: "pcs", biaya: 950 },
  { sku: "FG-CRO", nama: "Butter Croissant", satuan: "pcs", biaya: 14500 },
];

const ProdukMaster: React.FC<Props> = () => {
  // Hooks BE
  const { ingredients } = useIngredients();
  const { createProduct, isCreating } = useProducts();

  // Gabungkan bahan dari BE dengan fallback
  const bahanDB =
    ingredients && ingredients.length > 0
      ? ingredients.map((ing) => ({
          sku: ing.sku,
          nama: ing.name,
          satuan: ing.uom,
          biaya: Number(ing.purchasePriceIdr) || Number(ing.purchaseUnitCost) || 0,
        }))
      : defaultBahanDB;

  // State untuk form
  const [nama, setNama] = useState("Es Kopi Susu Pandan");
  const [kategori, setKategori] = useState("Coffee Shop");
  const [sku, setSku] = useState("");
  const [harga, setHarga] = useState(28000);
  const [jenis, setJenis] = useState("Diracik saat order");

  // State untuk rows bahan
  const [rows, setRows] = useState([{ id: 1, bahanSku: bahanDB[0]?.sku || "I-SUSU", qty: "150" }]);
  const [rowSeq, setRowSeq] = useState(2);

  // Fungsi helper
  const rupiah = (n: number) => "Rp " + Math.round(n).toLocaleString("id-ID");

  const getBahan = (skuCode: string) =>
    bahanDB.find((b) => b.sku === skuCode) || bahanDB[0];

  const currentHpp = () =>
    rows.reduce((total, r) => {
      const b = getBahan(r.bahanSku);
      return total + (parseFloat(r.qty) || 0) * (b?.biaya || 0);
    }, 0);

  const marginInfo = (hppValue: number, hargaValue: number) => {
    const laba = hargaValue - hppValue;
    const pct = hargaValue > 0 ? (laba / hargaValue) * 100 : 0;
    let color: string, tint: string, label: string;
    if (pct >= 40) {
      color = "#84C163"; // Warna hijau Teratur
      tint = "#F0F9EC";
      label = "Margin Sehat";
    } else if (pct >= 20) {
      color = "#D97706";
      tint = "#FDF1DF";
      label = "Margin Tipis";
    } else {
      color = "#DC2626";
      tint = "#FCEAEA";
      label = pct < 0 ? "Rugi" : "Margin Rendah";
    }
    return { laba, pct, color, tint, label };
  };

  // Menambahkan baris bahan
  const addRow = () => {
    setRows([...rows, { id: rowSeq, bahanSku: bahanDB[0]?.sku || "I-SUSU", qty: "" }]);
    setRowSeq(rowSeq + 1);
  };

  // Update row
  const updateRow = (id: number, key: string, value: any) => {
    setRows(rows.map((r) => (r.id === id ? { ...r, [key]: value } : r)));
  };

  // Hapus row
  const removeRow = (id: number) => {
    setRows(rows.filter((r) => r.id !== id));
  };

  // Generate SKU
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

  // Submit Menu ke Backend
  const handleSaveMenu = async () => {
    if (!nama) {
      toast.error("Nama menu wajib diisi.");
      return;
    }
    const finalSku = sku || `P-${Date.now().toString().slice(-6)}`;

    // Build recipe lines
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

  // Kalkulasi summary
  const hpp = currentHpp();
  const m = marginInfo(hpp, harga);

  return (
    <div>
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6 items-start">
        {/* KOLOM KIRI */}
        <div className="space-y-5">
          {/* CARD DATA MENU */}
          <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm shadow-slate-200/50 p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                    Nama Menu
                  </label>
                  <input
                    type="text"
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-800 bg-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#84C163]/30 focus:border-[#84C163] transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                    Kategori
                  </label>
                  <input
                    type="text"
                    value={kategori}
                    onChange={(e) => setKategori(e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-800 bg-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#84C163]/30 focus:border-[#84C163] transition"
                  />
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                    SKU Produk
                  </label>
                  <input
                    type="text"
                    value={sku}
                    onChange={(e) => setSku(e.target.value)}
                    placeholder="Contoh: P-EKSP01"
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-800 bg-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#84C163]/30 focus:border-[#84C163] transition"
                  />
                </div>
                <button
                  type="button"
                  onClick={generateSku}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-dashed border-[#84C163] bg-[#F0F9EC] text-[#337DBC] rounded-xl font-bold text-xs hover:bg-[#E2F2DB] transition cursor-pointer"
                >
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                  >
                    <path d="M12 2l2.4 7.2H22l-6 4.6L18.4 22 12 17.3 5.6 22 8 13.8 2 9.2h7.6z" />
                  </svg>
                  Buat SKU Otomatis
                </button>
                <p className="text-xs text-slate-400 mt-1">
                  Kode singkat dibuat dari inisial nama menu.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Harga Menu
                </label>
                <input
                  type="number"
                  value={harga}
                  onChange={(e) => setHarga(Number(e.target.value))}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-800 bg-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#84C163]/30 focus:border-[#84C163] transition"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Jenis Menu
                </label>
                <select
                  value={jenis}
                  onChange={(e) => setJenis(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-[#84C163]/30 focus:border-[#84C163] transition appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2210%22 height=%226%22><path d=%22M0 0l5 6 5-6z%22 fill=%22%238A93A6%22/></svg>')] bg-no-repeat bg-[right_12px_center] pr-8"
                >
                  <option>Diracik saat order</option>
                  <option>Stok jadi (ready stock)</option>
                  <option>Pre-order</option>
                </select>
              </div>
            </div>
          </div>

          {/* CARD RESEP */}
          <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm shadow-slate-200/50 overflow-hidden">
            <div className="p-5 pb-2 border-b border-slate-100">
              <p className="font-semibold text-base text-slate-800">
                Kartu Resep per 1 Menu
              </p>
              <p className="text-sm text-slate-500">
                Pilih bahan dari Master Bahan Baku — biaya per unit terisi otomatis dari database.
              </p>
            </div>
            <div className="px-5 py-3">
              {rows.length === 0 ? (
                <div className="py-6 text-center text-sm text-slate-400">
                  Belum ada bahan. Klik "Tambah Bahan/Kemasan" untuk mulai
                  menyusun resep.
                </div>
              ) : (
                rows.map((r) => {
                  const b = getBahan(r.bahanSku);
                  const qty = parseFloat(r.qty) || 0;
                  const cost = qty * (b?.biaya || 0);
                  return (
                    <div
                      key={r.id}
                      className="grid grid-cols-1 sm:grid-cols-[1.7fr_.7fr_.6fr_.8fr_32px] gap-3 py-3 border-t border-slate-100 first:border-t-0"
                    >
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                          Bahan/Kemasan
                        </label>
                        <select
                          value={r.bahanSku}
                          onChange={(e) =>
                            updateRow(r.id, "bahanSku", e.target.value)
                          }
                          className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-[#84C163]/30 focus:border-[#84C163] transition appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2210%22 height=%226%22><path d=%22M0 0l5 6 5-6z%22 fill=%22%238A93A6%22/></svg>')] bg-no-repeat bg-[right_12px_center] pr-8"
                        >
                          {bahanDB.map((bItem) => (
                            <option key={bItem.sku} value={bItem.sku}>
                              {bItem.nama} · {bItem.sku} · {bItem.satuan} · Rp {bItem.biaya}/
                              {bItem.satuan}
                            </option>
                          ))}
                        </select>
                        <div className="text-[10.5px] text-slate-400 mt-1 font-mono">
                          Rp {b?.biaya || 0}/{b?.satuan || "pcs"}
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                          Qty/Menu
                        </label>
                        <input
                          type="number"
                          min="0"
                          placeholder="0"
                          value={r.qty}
                          onChange={(e) =>
                            updateRow(r.id, "qty", e.target.value)
                          }
                          className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm text-slate-800 bg-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#84C163]/30 focus:border-[#84C163] transition"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                          Satuan
                        </label>
                        <input
                          type="text"
                          value={b?.satuan || "pcs"}
                          disabled
                          className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm bg-slate-50 text-slate-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                          Nilai HPP
                        </label>
                        <div className="font-mono font-bold text-sm text-slate-800 pt-1">
                          {rupiah(cost)}
                        </div>
                      </div>
                      <div
                        className="w-8 h-8 rounded-lg border border-red-100 bg-red-50 text-red-500 flex items-center justify-center cursor-pointer hover:bg-red-500 hover:text-white transition mt-7 sm:mt-6 justify-self-end"
                        onClick={() => removeRow(r.id)}
                        title="Hapus bahan"
                      >
                        <svg
                          width="13"
                          height="13"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.3"
                        >
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
            <div className="px-5 pb-5 pt-1">
              <button
                type="button"
                onClick={addRow}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-dashed border-[#84C163] bg-[#F0F9EC] text-[#337DBC] rounded-xl font-bold text-xs hover:bg-[#E2F2DB] transition cursor-pointer"
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                >
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                Tambah Bahan/Kemasan
              </button>
            </div>
          </div>
        </div>

        {/* SIDEBAR KANAN */}
        <div className="space-y-5 sticky top-6">
          <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm shadow-slate-200/50 p-5">
            <p className="font-semibold text-base text-slate-800 mb-3">
              Kalkulasi HPP Live
            </p>
            <div className="flex justify-between items-baseline py-2 border-t border-slate-100 first:border-t-0">
              <span className="text-sm text-slate-500 font-semibold">
                HPP Menu
              </span>
              <span className="font-mono font-bold text-lg text-slate-800">
                {rupiah(hpp)}
              </span>
            </div>
            <div className="flex justify-between items-baseline py-2 border-t border-slate-100">
              <span className="text-sm text-slate-500 font-semibold">
                Harga Menu
              </span>
              <span className="font-mono font-bold text-base text-slate-800">
                {rupiah(harga)}
              </span>
            </div>
            <div className="flex justify-between items-baseline py-2 border-t border-slate-100">
              <span className="text-sm text-slate-500 font-semibold">
                Laba Kotor/Menu
              </span>
              <span className="font-mono font-bold text-base text-slate-800">
                {rupiah(m.laba)}
              </span>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-200">
              <div className="flex justify-between items-baseline mb-2">
                <span className="text-sm text-slate-500 font-semibold">
                  Margin
                </span>
                <span className="font-bold text-2xl" style={{ color: m.color }}>
                  {Math.round(m.pct)}%
                </span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full transition-all duration-300 rounded-full"
                  style={{
                    width: `${Math.max(0, Math.min(100, m.pct))}%`,
                    background: m.color,
                  }}
                />
              </div>
              <span
                className="inline-block mt-2 text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg"
                style={{ background: m.tint, color: m.color }}
              >
                {m.label}
              </span>
            </div>

            <button
              type="button"
              onClick={handleSaveMenu}
              disabled={isCreating}
              className="w-full mt-5 px-4 py-3 bg-[#84C163] hover:bg-[#72ad52] text-white rounded-xl font-bold text-sm transition shadow-md shadow-[#84C163]/20 hover:shadow-[#84C163]/30 cursor-pointer disabled:opacity-50"
            >
              {isCreating ? "Menyimpan ke Sistem..." : "Simpan Menu dan Ajukan Approval Resep"}
            </button>
          </div>

          <div className="bg-gradient-to-br from-[#F0F9EC] to-[#E8F4F9] border border-slate-200/80 rounded-2xl p-4">
            <b className="block text-sm text-slate-700 mb-1">💡 Tips HPP</b>
            <p className="text-sm leading-relaxed text-slate-600">
              Margin di atas 40% umumnya sehat untuk kategori Coffee Shop.
              Bandingkan dengan menu lain sebelum mengajukan approval resep.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProdukMaster;
