import React, { useState } from "react";
import {
  Search,
  Filter,
  Plus,
  Coffee,
  Eye,
  Edit,
  Trash2,
  TrendingUp,
  Percent,
  Tag,
  Package,
} from "lucide-react";
import { Modal, Form, Input, InputNumber, Select, Switch, message, Popconfirm, Tag as AntTag } from "antd";
import { useProducts } from "../../../../hooks/useProducts";
import type { Product } from "../../../../types/api";

export interface MockProductItem {
  id: string;
  sku: string;
  nama: string;
  kategori: string;
  hargaJual: number;
  hppEstimasi: number;
  marginPersen: number;
  status: "Aktif" | "Nonaktif";
  jenis: "Diracik saat order" | "Barang Jadi / Siap Jual";
  resep: {
    namaBahan: string;
    qty: number;
    satuan: string;
    biayaSubtotal: number;
  }[];
}

const DEFAULT_PRODUCTS: MockProductItem[] = [
  {
    id: "PRD-001",
    sku: "P-EKSP01",
    nama: "Es Kopi Susu Pandan",
    kategori: "Coffee",
    hargaJual: 28000,
    hppEstimasi: 8450,
    marginPersen: 69.8,
    status: "Aktif",
    jenis: "Diracik saat order",
    resep: [
      { namaBahan: "Fresh Milk Pasteurisasi", qty: 150, satuan: "ml", biayaSubtotal: 2775 },
      { namaBahan: "Coffee Bean House Blend", qty: 18, satuan: "gram", biayaSubtotal: 2790 },
      { namaBahan: "Syrup Pandan Aren", qty: 25, satuan: "ml", biayaSubtotal: 1050 },
      { namaBahan: "Paper Cup 16oz + Lid", qty: 1, satuan: "pcs", biayaSubtotal: 950 },
      { namaBahan: "Sedotan Ramah Lingkungan", qty: 1, satuan: "pcs", biayaSubtotal: 250 },
      { namaBahan: "Es Batu Kristal", qty: 100, satuan: "gram", biayaSubtotal: 635 },
    ],
  },
  {
    id: "PRD-002",
    sku: "P-AMER01",
    nama: "Americano Ice House Blend",
    kategori: "Coffee",
    hargaJual: 22000,
    hppEstimasi: 3840,
    marginPersen: 82.5,
    status: "Aktif",
    jenis: "Diracik saat order",
    resep: [
      { namaBahan: "Coffee Bean House Blend", qty: 18, satuan: "gram", biayaSubtotal: 2790 },
      { namaBahan: "Paper Cup 16oz + Lid", qty: 1, satuan: "pcs", biayaSubtotal: 950 },
      { namaBahan: "Air Mineral Filter", qty: 200, satuan: "ml", biayaSubtotal: 100 },
    ],
  },
  {
    id: "PRD-003",
    sku: "P-MATC01",
    nama: "Matcha Latte Cream",
    kategori: "Non-Coffee",
    hargaJual: 32000,
    hppEstimasi: 11200,
    marginPersen: 65.0,
    status: "Aktif",
    jenis: "Diracik saat order",
    resep: [
      { namaBahan: "Bubuk Matcha Premium", qty: 15, satuan: "gram", biayaSubtotal: 3750 },
      { namaBahan: "Fresh Milk Pasteurisasi", qty: 180, satuan: "ml", biayaSubtotal: 3330 },
      { namaBahan: "Simple Syrup", qty: 20, satuan: "ml", biayaSubtotal: 500 },
      { namaBahan: "Paper Cup 16oz + Lid", qty: 1, satuan: "pcs", biayaSubtotal: 950 },
    ],
  },
  {
    id: "PRD-004",
    sku: "FG-CRO01",
    nama: "Butter Croissant French",
    kategori: "Pastry",
    hargaJual: 26000,
    hppEstimasi: 14500,
    marginPersen: 44.2,
    status: "Aktif",
    jenis: "Barang Jadi / Siap Jual",
    resep: [
      { namaBahan: "Frozen Raw Croissant Pastry", qty: 1, satuan: "pcs", biayaSubtotal: 13500 },
      { namaBahan: "Paper Bag Food Grade", qty: 1, satuan: "pcs", biayaSubtotal: 1000 },
    ],
  },
  {
    id: "PRD-005",
    sku: "P-COLD01",
    nama: "Bottled Cold Brew 250ml",
    kategori: "Ready to Drink",
    hargaJual: 35000,
    hppEstimasi: 10500,
    marginPersen: 70.0,
    status: "Aktif",
    jenis: "Barang Jadi / Siap Jual",
    resep: [
      { namaBahan: "Single Origin Cold Brew Concentrate", qty: 250, satuan: "ml", biayaSubtotal: 7500 },
      { namaBahan: "Botol Kaca 250ml + Cap Seal", qty: 1, satuan: "pcs", biayaSubtotal: 3000 },
    ],
  },
];

interface DaftarProdukTableProps {
  onSwitchToCreate: () => void;
}

export const DaftarProdukTable: React.FC<DaftarProdukTableProps> = ({ onSwitchToCreate }) => {
  const [productList, setProductList] = useState<MockProductItem[]>(DEFAULT_PRODUCTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedKategori, setSelectedKategori] = useState<string>("All");

  // Modal states
  const [selectedProductForRecipe, setSelectedProductForRecipe] = useState<MockProductItem | null>(null);
  const [isRecipeModalOpen, setIsRecipeModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<MockProductItem | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editForm] = Form.useForm();

  // BE hook (fallback gracefully jika backend offline / belum konek)
  const { products: beProducts, isLoading } = useProducts();

  // Map BE data jika ada
  const displayProducts: MockProductItem[] =
    beProducts && beProducts.length > 0
      ? beProducts.map((p: Product) => {
          const sellingPrice = Number(p.sellingPriceIdr) || 0;
          const mockHpp = Math.round(sellingPrice * 0.35);
          const margin = sellingPrice > 0 ? ((sellingPrice - mockHpp) / sellingPrice) * 100 : 0;
          return {
            id: p.id,
            sku: p.sku || `P-${p.id.slice(0, 6)}`,
            nama: p.name,
            kategori: p.category || "Umum",
            hargaJual: sellingPrice,
            hppEstimasi: mockHpp,
            marginPersen: Math.round(margin * 10) / 10,
            status: p.isActive ? "Aktif" : "Nonaktif",
            jenis: p.kind === "made_to_order" ? "Diracik saat order" : "Barang Jadi / Siap Jual",
            resep: [
              { namaBahan: "Komposisi Resep Utama", qty: 1, satuan: "porsi", biayaSubtotal: mockHpp },
            ],
          };
        })
      : productList;

  const rupiah = (n: number) => "Rp " + Math.round(n).toLocaleString("id-ID");

  const filteredProducts = displayProducts.filter((item) => {
    const matchSearch =
      item.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCategory = selectedKategori === "All" || item.kategori === selectedKategori;
    return matchSearch && matchCategory;
  });

  const categories = ["All", ...Array.from(new Set(displayProducts.map((p) => p.kategori)))];

  // Actions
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

  const handleSaveEdit = (values: any) => {
    if (!editingProduct) return;
    const updated = displayProducts.map((item) =>
      item.id === editingProduct.id
        ? {
            ...item,
            nama: values.nama,
            kategori: values.kategori,
            hargaJual: values.hargaJual,
            status: values.status ? ("Aktif" as const) : ("Nonaktif" as const),
            marginPersen:
              values.hargaJual > 0
                ? Math.round(((values.hargaJual - item.hppEstimasi) / values.hargaJual) * 1000) / 10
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

  // Summary Metrics
  const totalMenu = filteredProducts.length;
  const avgMargin =
    totalMenu > 0
      ? Math.round(filteredProducts.reduce((acc, p) => acc + p.marginPersen, 0) / totalMenu)
      : 0;

  return (
    <div className="space-y-6">
      {/* Top Banner KPI */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Menu Tersimpan</div>
            <div className="text-2xl font-black text-slate-800 mt-1">{totalMenu} Produk</div>
            <div className="text-xs text-[#84C163] font-semibold mt-1">Siap dijual di POS Kasir</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-[#84C163]/10 text-[#84C163] flex items-center justify-center font-bold">
            <Package className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Rata-Rata Margin Laba</div>
            <div className="text-2xl font-black text-[#337DBC] mt-1">{avgMargin}%</div>
            <div className="text-xs text-slate-500 font-medium mt-1">Target bisnis &gt; 60%</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-[#337DBC]/10 text-[#337DBC] flex items-center justify-center font-bold">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Katalog Teraktif</div>
            <div className="text-2xl font-black text-slate-800 mt-1">Coffee & Pastry</div>
            <div className="text-xs text-slate-500 font-medium mt-1">Kategori utama outlet</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold">
            <Coffee className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Action Bar (Search, Category Filter, and Add Button) */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari menu berdasarkan nama atau SKU..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#84C163]/30 focus:border-[#84C163] transition"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={selectedKategori}
              onChange={(e) => setSelectedKategori(e.target.value)}
              className="border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-700 bg-white focus:outline-none focus:border-[#84C163]"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === "All" ? "Semua Kategori" : cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          onClick={onSwitchToCreate}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#84C163] hover:bg-[#72ab53] text-white font-bold text-sm rounded-xl shadow-sm transition active:scale-95 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Kalkulasi Menu Baru
        </button>
      </div>

      {/* Product Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-700">
            <thead className="bg-slate-50 border-b border-slate-200/80 text-xs font-bold text-slate-500 uppercase tracking-wider">
              <tr>
                <th className="px-5 py-3.5">Menu / Resep</th>
                <th className="px-5 py-3.5">Kategori & Jenis</th>
                <th className="px-5 py-3.5 text-right">Harga Jual</th>
                <th className="px-5 py-3.5 text-right">Estimasi HPP</th>
                <th className="px-5 py-3.5 text-center">Margin Laba</th>
                <th className="px-5 py-3.5 text-center">Status</th>
                <th className="px-5 py-3.5 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {isLoading ? (
                <tr>
                  <td colSpan={7} className="px-5 py-10 text-center text-slate-400">
                    Memuat daftar produk menu dari server...
                  </td>
                </tr>
              ) : filteredProducts.length > 0 ? (
                filteredProducts.map((p) => {
                  const isHealthy = p.marginPersen >= 50;
                  const isWarning = p.marginPersen >= 30 && p.marginPersen < 50;
                  return (
                    <tr key={p.id} className="hover:bg-slate-50/80 transition">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200/60 flex items-center justify-center text-[#84C163] font-bold">
                            <Coffee className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="font-bold text-slate-900">{p.nama}</div>
                            <div className="text-xs font-mono text-slate-400">{p.sku}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex flex-col gap-1">
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700">
                            <Tag className="w-3 h-3 text-[#337DBC]" /> {p.kategori}
                          </span>
                          <span className="text-[11px] text-slate-400">{p.jenis}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-right font-bold text-slate-900">
                        {rupiah(p.hargaJual)}
                      </td>
                      <td className="px-5 py-4 text-right font-medium text-slate-600">
                        {rupiah(p.hppEstimasi)}
                      </td>
                      <td className="px-5 py-4 text-center">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
                            isHealthy
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200/60"
                              : isWarning
                              ? "bg-amber-50 text-amber-700 border border-amber-200/60"
                              : "bg-rose-50 text-rose-700 border border-rose-200/60"
                          }`}
                        >
                          <Percent className="w-3 h-3" />
                          {p.marginPersen}%
                        </span>
                      </td>
                      <td className="px-5 py-4 text-center">
                        <AntTag
                          color={p.status === "Aktif" ? "success" : "default"}
                          className="rounded-full font-bold px-2.5"
                        >
                          {p.status}
                        </AntTag>
                      </td>
                      <td className="px-5 py-4 text-center">
                        <div className="inline-flex items-center justify-center gap-1.5">
                          <button
                            onClick={() => handleOpenRecipe(p)}
                            title="Lihat Komposisi Resep & HPP"
                            className="p-1.5 text-slate-500 hover:text-[#84C163] hover:bg-slate-100 rounded-lg transition cursor-pointer"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleOpenEdit(p)}
                            title="Edit Menu"
                            className="p-1.5 text-slate-500 hover:text-[#337DBC] hover:bg-slate-100 rounded-lg transition cursor-pointer"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <Popconfirm
                            title="Hapus Menu Ini?"
                            description={`Apakah Anda yakin ingin menghapus "${p.nama}"?`}
                            onConfirm={() => handleDelete(p.id, p.nama)}
                            okText="Hapus"
                            cancelText="Batal"
                            okButtonProps={{ danger: true }}
                          >
                            <button
                              title="Hapus Menu"
                              className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </Popconfirm>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="px-5 py-12 text-center">
                    <div className="max-w-xs mx-auto text-slate-400 space-y-2">
                      <Package className="w-10 h-10 mx-auto text-slate-300" />
                      <p className="text-sm font-medium">Tidak ada menu yang sesuai kriteria pencarian.</p>
                      <button
                        onClick={onSwitchToCreate}
                        className="text-xs text-[#84C163] font-bold hover:underline"
                      >
                        + Tambah menu baru sekarang
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Detail Resep & Breakdown HPP */}
      <Modal
        title={
          <div className="flex items-center gap-2">
            <Coffee className="w-5 h-5 text-[#84C163]" />
            <span>Rincian Kartu Resep & HPP: {selectedProductForRecipe?.nama}</span>
          </div>
        }
        open={isRecipeModalOpen}
        onCancel={() => setIsRecipeModalOpen(false)}
        footer={null}
        width={680}
      >
        {selectedProductForRecipe && (
          <div className="space-y-4 pt-2">
            {/* Header info */}
            <div className="grid grid-cols-3 gap-3 p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 text-xs">
              <div>
                <span className="text-slate-400 block font-medium">SKU Menu:</span>
                <span className="font-mono font-bold text-slate-800">{selectedProductForRecipe.sku}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-medium">Harga Jual Menu:</span>
                <span className="font-bold text-[#84C163]">
                  {rupiah(selectedProductForRecipe.hargaJual)}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block font-medium">Margin Bersih:</span>
                <span className="font-bold text-[#337DBC]">
                  {selectedProductForRecipe.marginPersen}% (Laba:{" "}
                  {rupiah(selectedProductForRecipe.hargaJual - selectedProductForRecipe.hppEstimasi)})
                </span>
              </div>
            </div>

            {/* Recipe table */}
            <div className="border border-slate-200/80 rounded-xl overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-slate-600 font-bold border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-2.5">Bahan Baku / Komponen</th>
                    <th className="px-4 py-2.5 text-center">Pemakaian</th>
                    <th className="px-4 py-2.5 text-right">Estimasi Biaya</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {selectedProductForRecipe.resep.map((r, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/60">
                      <td className="px-4 py-2.5 font-medium text-slate-800">{r.namaBahan}</td>
                      <td className="px-4 py-2.5 text-center text-slate-600 font-mono">
                        {r.qty} {r.satuan}
                      </td>
                      <td className="px-4 py-2.5 text-right font-semibold text-slate-800">
                        {rupiah(r.biayaSubtotal)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-slate-50 font-bold text-slate-800 border-t border-slate-200">
                  <tr>
                    <td colSpan={2} className="px-4 py-2.5 text-right">
                      Total HPP per Porsi:
                    </td>
                    <td className="px-4 py-2.5 text-right text-emerald-700">
                      {rupiah(selectedProductForRecipe.hppEstimasi)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>

            <div className="text-right">
              <button
                onClick={() => setIsRecipeModalOpen(false)}
                className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition"
              >
                Tutup
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Modal Edit Produk */}
      <Modal
        title="Edit Data Menu & Harga"
        open={isEditModalOpen}
        onCancel={() => setIsEditModalOpen(false)}
        footer={null}
      >
        <Form form={editForm} layout="vertical" onFinish={handleSaveEdit} className="mt-4">
          <Form.Item name="nama" label="Nama Menu" rules={[{ required: true, message: "Wajib diisi" }]}>
            <Input placeholder="Contoh: Es Kopi Susu Pandan" />
          </Form.Item>
          <Form.Item name="kategori" label="Kategori" rules={[{ required: true, message: "Wajib diisi" }]}>
            <Select>
              <Select.Option value="Coffee">Coffee</Select.Option>
              <Select.Option value="Non-Coffee">Non-Coffee</Select.Option>
              <Select.Option value="Pastry">Pastry</Select.Option>
              <Select.Option value="Ready to Drink">Ready to Drink</Select.Option>
              <Select.Option value="Food">Food / Makanan Utama</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="hargaJual" label="Harga Jual (Rp)" rules={[{ required: true, message: "Wajib diisi" }]}>
            <InputNumber className="w-full" min={0} step={500} />
          </Form.Item>
          <Form.Item name="status" label="Status Menu Aktif" valuePropName="checked">
            <Switch checkedChildren="Aktif" unCheckedChildren="Nonaktif" />
          </Form.Item>
          <div className="flex justify-end gap-2 mt-6">
            <button
              type="button"
              onClick={() => setIsEditModalOpen(false)}
              className="px-4 py-2 text-xs font-bold text-slate-500 hover:bg-slate-100 rounded-xl transition"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-bold text-white bg-[#84C163] hover:bg-[#72ab53] rounded-xl shadow-sm transition"
            >
              Simpan Perubahan
            </button>
          </div>
        </Form>
      </Modal>
    </div>
  );
};
