import React, { useState } from "react";
import { Plus, Search, Filter, Edit, Trash2, Package, Tag } from "lucide-react";
import { Modal, Form, Input, Select, InputNumber, Button, message } from "antd";
import { useIngredients } from "../../../../hooks/useIngredients";
import type { IngredientCategory, Uom } from "../../../../types/api";

interface BahanBakuItem {
  id: string;
  sku: string;
  nama: string;
  kategori: string;
  satuan: string;
  hargaBeli: number;
  stokMinimal: number;
  pemasok: string;
  status: "Aktif" | "Hampir Habis" | "Habis";
}

const CATEGORY_MAP_TO_UI: Record<string, string> = {
  dairy: "Susu & Olahan",
  coffee_bean: "Biji Kopi",
  syrup: "Sirup & Pemanis",
  packaging: "Kemasan",
  flavor_powder: "Bubuk Flavor",
};

const CATEGORY_MAP_TO_API: Record<string, IngredientCategory> = {
  "Susu & Olahan": "dairy",
  "Biji Kopi": "coffee_bean",
  "Sirup & Pemanis": "syrup",
  Kemasan: "packaging",
  "Bubuk Flavor": "flavor_powder",
};

const initialData: BahanBakuItem[] = [
  {
    id: "1",
    sku: "BB-001",
    nama: "Fresh Milk Pasteurisasi 1L",
    kategori: "Susu & Olahan",
    satuan: "ml",
    hargaBeli: 18500,
    stokMinimal: 10000,
    pemasok: "PT Greenfield Indonesia",
    status: "Aktif",
  },
  {
    id: "2",
    sku: "BB-002",
    nama: "Biji Kopi Arabica House Blend 1kg",
    kategori: "Biji Kopi",
    satuan: "gram",
    hargaBeli: 155000,
    stokMinimal: 2000,
    pemasok: "Kopi Nusantara Roastery",
    status: "Aktif",
  },
  {
    id: "3",
    sku: "BB-003",
    nama: "Sirup Aren Organik 1L",
    kategori: "Sirup & Pemanis",
    satuan: "ml",
    hargaBeli: 42000,
    stokMinimal: 3000,
    pemasok: "CV Aren Makmur",
    status: "Aktif",
  },
  {
    id: "4",
    sku: "BB-004",
    nama: "Paper Cup 16oz + Lid",
    kategori: "Kemasan",
    satuan: "pcs",
    hargaBeli: 950,
    stokMinimal: 500,
    pemasok: "PT Packindo Utama",
    status: "Hampir Habis",
  },
  {
    id: "5",
    sku: "BB-005",
    nama: "Bubuk Matcha Premium 500g",
    kategori: "Bubuk Flavor",
    satuan: "gram",
    hargaBeli: 125000,
    stokMinimal: 1000,
    pemasok: "Japan Tea Import",
    status: "Habis",
  },
];

const MasterBahanBaku: React.FC = () => {
  const [localData, setLocalData] = useState<BahanBakuItem[]>(initialData);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedKategori, setSelectedKategori] = useState<string>("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<BahanBakuItem | null>(null);
  const [form] = Form.useForm();
  const [editForm] = Form.useForm();

  // Koneksi BE via hook useIngredients
  const {
    ingredients,
    isLoading,
    createIngredient,
    deleteIngredient,
    isCreating,
  } = useIngredients({
    search: searchQuery || undefined,
    category: selectedKategori !== "All" ? CATEGORY_MAP_TO_API[selectedKategori] : undefined,
  });

  const rupiah = (val: number) => "Rp " + val.toLocaleString("id-ID");

  // Jika data dari API BE tersedia, prioritaskan data BE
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

  const handleAdd = async (values: any) => {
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
      // Fallback lokal jika server offline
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

  const handleSaveEdit = (values: any) => {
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

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gradient-to-r from-[#84C163]/10 to-[#337DBC]/10 p-5 rounded-2xl border border-[#E9EDF3]">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-[#1E293B] flex items-center gap-2">
            <Package className="w-6 h-6 text-[#84C163]" />
            Master Bahan Baku
          </h1>
          <p className="text-sm text-[#64748B]">
            Kelola data bahan mentah, komponen racikan, serta info pemasok (Terhubung ke Sistem Backend)
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-[#84C163] hover:bg-[#73b052] text-white font-semibold px-4 py-2.5 rounded-xl transition shadow-sm hover:shadow-md cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Tambah Bahan Baku
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3 justify-between items-center bg-white p-4 rounded-xl border border-[#E9EDF3] shadow-sm">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
          <input
            type="text"
            placeholder="Cari SKU atau nama bahan..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:border-[#337DBC] transition"
          />
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-[#64748B]" />
          <select
            value={selectedKategori}
            onChange={(e) => setSelectedKategori(e.target.value)}
            className="w-full sm:w-auto text-sm border border-[#E2E8F0] rounded-lg px-3 py-2 bg-white focus:outline-none focus:border-[#337DBC]"
          >
            <option value="All">Semua Kategori</option>
            <option value="Susu & Olahan">Susu & Olahan</option>
            <option value="Biji Kopi">Biji Kopi</option>
            <option value="Sirup & Pemanis">Sirup & Pemanis</option>
            <option value="Kemasan">Kemasan</option>
            <option value="Bubuk Flavor">Bubuk Flavor</option>
          </select>
        </div>
      </div>

      {/* Data Table */}
      <div className="overflow-x-auto bg-white rounded-xl border border-[#E9EDF3] shadow-sm">
        <table className="w-full text-left text-sm text-[#334155]">
          <thead className="bg-[#F8FAFC] border-b border-[#E9EDF3] text-xs font-semibold text-[#64748B] uppercase">
            <tr>
              <th className="px-5 py-3.5">SKU / Kode</th>
              <th className="px-5 py-3.5">Nama Bahan</th>
              <th className="px-5 py-3.5">Kategori</th>
              <th className="px-5 py-3.5">Satuan</th>
              <th className="px-5 py-3.5">Harga Beli / Satuan</th>
              <th className="px-5 py-3.5">Pemasok Utama</th>
              <th className="px-5 py-3.5 text-center">Status</th>
              <th className="px-5 py-3.5 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E9EDF3]">
            {isLoading ? (
              <tr>
                <td colSpan={8} className="px-5 py-8 text-center text-[#94A3B8]">
                  Memuat data bahan baku dari server...
                </td>
              </tr>
            ) : filteredData.length > 0 ? (
              filteredData.map((item) => (
                <tr key={item.id} className="hover:bg-[#F8FAFC]/80 transition">
                  <td className="px-5 py-4 font-mono font-medium text-[#337DBC]">
                    {item.sku}
                  </td>
                  <td className="px-5 py-4 font-semibold text-[#1E293B]">
                    {item.nama}
                  </td>
                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-1 bg-[#F1F5F9] text-[#475569] text-xs font-medium px-2.5 py-1 rounded-md">
                      <Tag className="w-3 h-3 text-[#64748B]" /> {item.kategori}
                    </span>
                  </td>
                  <td className="px-5 py-4 font-medium text-[#64748B]">
                    {item.satuan}
                  </td>
                  <td className="px-5 py-4 font-semibold text-[#2E7D32]">
                    {rupiah(item.hargaBeli)}
                  </td>
                  <td className="px-5 py-4 text-[#64748B]">{item.pemasok}</td>
                  <td className="px-5 py-4 text-center">
                    {item.status === "Aktif" && (
                      <span className="bg-[#E8F5E9] text-[#2E7D32] text-xs font-bold px-2.5 py-1 rounded-full">
                        Aktif
                      </span>
                    )}
                    {item.status === "Hampir Habis" && (
                      <span className="bg-[#FEF3C7] text-[#D97706] text-xs font-bold px-2.5 py-1 rounded-full">
                        Hampir Habis
                      </span>
                    )}
                    {item.status === "Habis" && (
                      <span className="bg-[#FEE2E2] text-[#DC2626] text-xs font-bold px-2.5 py-1 rounded-full">
                        Habis
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => handleOpenEdit(item)}
                        className="p-1.5 hover:bg-[#F1F5F9] text-[#337DBC] rounded-lg transition cursor-pointer"
                        title="Edit Bahan Baku"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="p-1.5 hover:bg-[#FEE2E2] text-[#DC2626] rounded-lg transition cursor-pointer"
                        title="Hapus"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={8}
                  className="px-5 py-8 text-center text-[#94A3B8]"
                >
                  Tidak ada data bahan baku yang ditemukan.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal Tambah Bahan Baku */}
      <Modal
        title="Tambah Data Bahan Baku"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
        destroyOnClose
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleAdd}
          className="mt-4"
        >
          <Form.Item
            name="sku"
            label="SKU / Kode Bahan"
            rules={[{ required: true, message: "Wajib diisi" }]}
          >
            <Input placeholder="Contoh: BB-006" />
          </Form.Item>
          <Form.Item
            name="nama"
            label="Nama Bahan Baku"
            rules={[{ required: true, message: "Wajib diisi" }]}
          >
            <Input placeholder="Contoh: Gula Cair 1L" />
          </Form.Item>
          <div className="grid grid-cols-2 gap-4">
            <Form.Item
              name="kategori"
              label="Kategori"
              rules={[{ required: true, message: "Wajib dipilih" }]}
            >
              <Select placeholder="Pilih Kategori">
                <Select.Option value="Susu & Olahan">
                  Susu & Olahan
                </Select.Option>
                <Select.Option value="Biji Kopi">Biji Kopi</Select.Option>
                <Select.Option value="Sirup & Pemanis">
                  Sirup & Pemanis
                </Select.Option>
                <Select.Option value="Kemasan">Kemasan</Select.Option>
                <Select.Option value="Bubuk Flavor">Bubuk Flavor</Select.Option>
              </Select>
            </Form.Item>
            <Form.Item
              name="satuan"
              label="Satuan Ukur"
              rules={[{ required: true, message: "Wajib dipilih" }]}
            >
              <Select placeholder="Pilih Satuan">
                <Select.Option value="ml">ml (Milliliter)</Select.Option>
                <Select.Option value="gram">gram (Gram)</Select.Option>
                <Select.Option value="kg">kg (Kilogram)</Select.Option>
                <Select.Option value="pcs">pcs (Pieces)</Select.Option>
              </Select>
            </Form.Item>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Form.Item
              name="hargaBeli"
              label="Harga Beli per Satuan"
              rules={[{ required: true, message: "Wajib diisi" }]}
            >
              <InputNumber
                className="w-full"
                prefix="Rp"
                min={0}
                placeholder="15000"
              />
            </Form.Item>
            <Form.Item
              name="stokMinimal"
              label="Stok Minimal Alert"
              rules={[{ required: true, message: "Wajib diisi" }]}
            >
              <InputNumber className="w-full" min={0} placeholder="1000" />
            </Form.Item>
          </div>
          <Form.Item name="pemasok" label="Pemasok / Supplier Utama">
            <Input placeholder="Contoh: PT Distro Utama" />
          </Form.Item>
          <div className="flex justify-end gap-2 mt-6">
            <Button onClick={() => setIsModalOpen(false)}>Batal</Button>
            <Button
              type="primary"
              htmlType="submit"
              loading={isCreating}
              style={{ backgroundColor: "#84C163", borderColor: "#84C163" }}
            >
              Simpan Bahan Baku
            </Button>
          </div>
        </Form>
      </Modal>

      {/* Modal Edit Bahan Baku */}
      <Modal
        title="Edit Data Bahan Baku"
        open={isEditModalOpen}
        onCancel={() => setIsEditModalOpen(false)}
        footer={null}
        destroyOnClose
      >
        <Form form={editForm} layout="vertical" onFinish={handleSaveEdit} className="mt-4">
          <div className="grid grid-cols-2 gap-4">
            <Form.Item name="sku" label="SKU / Kode Bahan" rules={[{ required: true, message: "Wajib diisi" }]}>
              <Input />
            </Form.Item>
            <Form.Item name="nama" label="Nama Bahan" rules={[{ required: true, message: "Wajib diisi" }]}>
              <Input />
            </Form.Item>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Form.Item name="kategori" label="Kategori" rules={[{ required: true, message: "Wajib dipilih" }]}>
              <Select>
                <Select.Option value="Susu & Olahan">Susu & Olahan</Select.Option>
                <Select.Option value="Biji Kopi">Biji Kopi</Select.Option>
                <Select.Option value="Sirup & Pemanis">Sirup & Pemanis</Select.Option>
                <Select.Option value="Kemasan">Kemasan</Select.Option>
                <Select.Option value="Bubuk Flavor">Bubuk Flavor</Select.Option>
              </Select>
            </Form.Item>
            <Form.Item name="satuan" label="Satuan Ukur" rules={[{ required: true, message: "Wajib dipilih" }]}>
              <Select>
                <Select.Option value="ml">ml (Milliliter)</Select.Option>
                <Select.Option value="gram">gram (Gram)</Select.Option>
                <Select.Option value="kg">kg (Kilogram)</Select.Option>
                <Select.Option value="pcs">pcs (Pieces)</Select.Option>
              </Select>
            </Form.Item>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Form.Item name="hargaBeli" label="Harga Beli" rules={[{ required: true, message: "Wajib diisi" }]}>
              <InputNumber className="w-full" prefix="Rp" min={0} />
            </Form.Item>
            <Form.Item name="stokMinimal" label="Stok Minimal Alert" rules={[{ required: true, message: "Wajib diisi" }]}>
              <InputNumber className="w-full" min={0} />
            </Form.Item>
          </div>
          <Form.Item name="pemasok" label="Pemasok / Supplier">
            <Input />
          </Form.Item>
          <div className="flex justify-end gap-2 mt-6">
            <Button onClick={() => setIsEditModalOpen(false)}>Batal</Button>
            <Button type="primary" htmlType="submit" style={{ backgroundColor: "#337DBC", borderColor: "#337DBC" }}>
              Perbarui Data
            </Button>
          </div>
        </Form>
      </Modal>
    </div>
  );
};

export default MasterBahanBaku;
