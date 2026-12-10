import React, { useState } from "react";
import { Plus, Search, Filter, Warehouse, AlertTriangle, ArrowDownRight, Edit, History } from "lucide-react";
import { Modal, Form, Input, Select, InputNumber, Button, message } from "antd";
import { useInventory } from "../../../../hooks/useInventory";
import type { ItemType } from "../../../../types/api";

interface InventoryItem {
  id: string;
  sku: string;
  namaBarang: string;
  tipe: "Bahan Baku" | "Barang Jadi / Produk";
  lokasiGudang: string;
  stokFisik: number;
  stokTersedia: number;
  stokMinimum: number;
  satuan: string;
  statusStok: "Aman" | "Menipis" | "Kritis / Habis";
}

const initialInventory: InventoryItem[] = [
  { id: "1", sku: "BB-001", namaBarang: "Fresh Milk Pasteurisasi 1L", tipe: "Bahan Baku", lokasiGudang: "Chiller Utama A-1", stokFisik: 45000, stokTersedia: 42000, stokMinimum: 10000, satuan: "ml", statusStok: "Aman" },
  { id: "2", sku: "BB-002", namaBarang: "Biji Kopi Arabica House Blend 1kg", tipe: "Bahan Baku", lokasiGudang: "Rak Dry Storage B-2", stokFisik: 8500, stokTersedia: 8000, stokMinimum: 2000, satuan: "gram", statusStok: "Aman" },
  { id: "3", sku: "BB-004", namaBarang: "Paper Cup 16oz + Lid", tipe: "Bahan Baku", lokasiGudang: "Rak Packaging C-1", stokFisik: 650, stokTersedia: 600, stokMinimum: 500, satuan: "pcs", statusStok: "Menipis" },
  { id: "4", sku: "PRD-010", namaBarang: "Bottled Cold Brew 250ml", tipe: "Barang Jadi / Produk", lokasiGudang: "Display Chiller Front", stokFisik: 12, stokTersedia: 10, stokMinimum: 15, satuan: "botol", statusStok: "Menipis" },
  { id: "5", sku: "BB-005", namaBarang: "Bubuk Matcha Premium 500g", tipe: "Bahan Baku", lokasiGudang: "Rak Dry Storage B-3", stokFisik: 0, stokTersedia: 0, stokMinimum: 1000, satuan: "gram", statusStok: "Kritis / Habis" },
];

const MasterInventory: React.FC = () => {
  const [localInventory, setLocalInventory] = useState<InventoryItem[]>(initialInventory);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTipe, setSelectedTipe] = useState<string>("All");
  const [isStockModalOpen, setIsStockModalOpen] = useState(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
  const [historyItem, setHistoryItem] = useState<InventoryItem | null>(null);
  const [form] = Form.useForm();

  const itemTypeParam: ItemType | undefined =
    selectedTipe === "Bahan Baku"
      ? "ingredient"
      : selectedTipe === "Barang Jadi / Produk"
      ? "finished_good"
      : undefined;

  // Koneksi BE via useInventory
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
      ? beInventory.map((item) => {
          let statusStok: "Aman" | "Menipis" | "Kritis / Habis" = "Aman";
          const min = Number(item.minStock) || 0;
          const onHand = Number(item.qtyOnHand) || 0;
          if (onHand === 0) statusStok = "Kritis / Habis";
          else if (onHand <= min) statusStok = "Menipis";

          return {
            id: item.id,
            sku: item.sku || `SKU-${item.id.slice(0, 6)}`,
            namaBarang: item.name,
            tipe: item.itemType === "ingredient" ? "Bahan Baku" : "Barang Jadi / Produk",
            lokasiGudang: item.warehouseName || "Gudang Utama",
            stokFisik: onHand,
            stokTersedia: Number(item.qtyAvailable) || onHand,
            stokMinimum: min,
            satuan: item.uom,
            statusStok,
          };
        })
      : localInventory;

  const filteredInventory = displayInventory.filter((item) => {
    const matchSearch =
      item.namaBarang.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchQuery.toLowerCase());
    const matchTipe = selectedTipe === "All" || item.tipe === selectedTipe;
    return matchSearch && matchTipe;
  });

  const handleStockAdjustment = async (values: any) => {
    const targetItem = displayInventory.find((i) => i.sku === values.sku);
    const direction = values.jenis === "MASUK" ? "in" : "out";

    try {
      if (targetItem) {
        await createAdjustment({
          itemType: targetItem.tipe === "Bahan Baku" ? "ingredient" : "finished_good",
          itemId: targetItem.id,
          direction,
          qty: Number(values.jumlah) || 1,
          notes: values.catatan,
        });
        message.success("Adjustment stok berhasil disimpan ke server!");
      }
    } catch {
      // Fallback lokal
      const updated = localInventory.map((item) => {
        if (item.sku === values.sku) {
          const newStok =
            values.jenis === "MASUK"
              ? item.stokFisik + values.jumlah
              : Math.max(0, item.stokFisik - values.jumlah);
          let newStatus: "Aman" | "Menipis" | "Kritis / Habis" = "Aman";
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

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gradient-to-r from-[#337DBC]/10 to-[#84C163]/10 p-5 rounded-2xl border border-[#E9EDF3]">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-[#1E293B] flex items-center gap-2">
            <Warehouse className="w-6 h-6 text-[#337DBC]" />
            Master Persediaan & Stok (Inventory)
          </h1>
          <p className="text-sm text-[#64748B]">Monitoring posisi stok gudang, penyesuaian opnam, dan batas minimum alert</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setIsStockModalOpen(true)}
            className="flex items-center gap-2 bg-[#337DBC] hover:bg-[#28669b] text-white font-semibold px-4 py-2.5 rounded-xl transition shadow-sm hover:shadow-md cursor-pointer text-sm"
          >
            <Plus className="w-4 h-4" /> Adjustment / Transaksi Stok
          </button>
        </div>
      </div>

      {/* Ringkasan Status Stok */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl border border-[#E9EDF3] shadow-sm flex items-center gap-4">
          <div className="p-3 bg-[#E8F5E9] text-[#2E7D32] rounded-xl">
            <Warehouse className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-[#64748B] font-medium">Total Item Inventaris</p>
            <p className="text-xl font-bold text-[#1E293B]">{displayInventory.length} Item</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-[#E9EDF3] shadow-sm flex items-center gap-4">
          <div className="p-3 bg-[#FEF3C7] text-[#D97706] rounded-xl">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-[#64748B] font-medium">Stok Menipis Alert</p>
            <p className="text-xl font-bold text-[#D97706]">
              {displayInventory.filter((i) => i.statusStok === "Menipis").length} Item
            </p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-[#E9EDF3] shadow-sm flex items-center gap-4">
          <div className="p-3 bg-[#FEE2E2] text-[#DC2626] rounded-xl">
            <ArrowDownRight className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-[#64748B] font-medium">Habis / Perlu Reorder</p>
            <p className="text-xl font-bold text-[#DC2626]">
              {displayInventory.filter((i) => i.statusStok === "Kritis / Habis").length} Item
            </p>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3 justify-between items-center bg-white p-4 rounded-xl border border-[#E9EDF3] shadow-sm">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
          <input
            type="text"
            placeholder="Cari SKU atau nama barang inventaris..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:border-[#337DBC] transition"
          />
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-[#64748B]" />
          <select
            value={selectedTipe}
            onChange={(e) => setSelectedTipe(e.target.value)}
            className="w-full sm:w-auto text-sm border border-[#E2E8F0] rounded-lg px-3 py-2 bg-white focus:outline-none focus:border-[#337DBC]"
          >
            <option value="All">Semua Tipe Barang</option>
            <option value="Bahan Baku">Bahan Baku</option>
            <option value="Barang Jadi / Produk">Barang Jadi / Produk</option>
          </select>
        </div>
      </div>

      {/* Table Inventaris */}
      <div className="overflow-x-auto bg-white rounded-xl border border-[#E9EDF3] shadow-sm">
        <table className="w-full text-left text-sm text-[#334155]">
          <thead className="bg-[#F8FAFC] border-b border-[#E9EDF3] text-xs font-semibold text-[#64748B] uppercase">
            <tr>
              <th className="px-5 py-3.5">SKU / Kode</th>
              <th className="px-5 py-3.5">Nama Barang</th>
              <th className="px-5 py-3.5">Tipe</th>
              <th className="px-5 py-3.5">Lokasi Gudang</th>
              <th className="px-5 py-3.5 text-right">Stok Fisik</th>
              <th className="px-5 py-3.5 text-right">Batas Min.</th>
              <th className="px-5 py-3.5 text-center">Status Stok</th>
              <th className="px-5 py-3.5 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E9EDF3]">
            {isLoading ? (
              <tr>
                <td colSpan={8} className="px-5 py-8 text-center text-[#94A3B8]">
                  Memuat data stok inventaris dari server...
                </td>
              </tr>
            ) : filteredInventory.length > 0 ? (
              filteredInventory.map((item) => (
                <tr key={item.id} className="hover:bg-[#F8FAFC]/80 transition">
                  <td className="px-5 py-4 font-mono font-medium text-[#337DBC]">{item.sku}</td>
                  <td className="px-5 py-4 font-semibold text-[#1E293B]">{item.namaBarang}</td>
                  <td className="px-5 py-4 text-xs">
                    <span className={`px-2.5 py-1 rounded-md font-medium ${item.tipe === "Bahan Baku" ? "bg-[#F0FDF4] text-[#166534]" : "bg-[#EFF6FF] text-[#1E40AF]"}`}>
                      {item.tipe}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-[#64748B] text-xs font-medium">{item.lokasiGudang}</td>
                  <td className="px-5 py-4 text-right font-bold text-[#1E293B]">
                    {item.stokFisik.toLocaleString("id-ID")} <span className="text-xs font-normal text-[#64748B]">{item.satuan}</span>
                  </td>
                  <td className="px-5 py-4 text-right font-medium text-[#64748B]">
                    {item.stokMinimum.toLocaleString("id-ID")} <span className="text-xs font-normal text-[#94A3B8]">{item.satuan}</span>
                  </td>
                  <td className="px-5 py-4 text-center">
                    {item.statusStok === "Aman" && <span className="bg-[#E8F5E9] text-[#2E7D32] text-xs font-bold px-2.5 py-1 rounded-full">Aman</span>}
                    {item.statusStok === "Menipis" && <span className="bg-[#FEF3C7] text-[#D97706] text-xs font-bold px-2.5 py-1 rounded-full">Menipis</span>}
                    {item.statusStok === "Kritis / Habis" && <span className="bg-[#FEE2E2] text-[#DC2626] text-xs font-bold px-2.5 py-1 rounded-full">Kritis / Habis</span>}
                  </td>
                  <td className="px-5 py-4 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <button
                        onClick={() => {
                          form.setFieldsValue({ sku: item.sku });
                          setIsStockModalOpen(true);
                        }}
                        className="p-1.5 hover:bg-[#F1F5F9] text-[#337DBC] rounded-lg transition cursor-pointer"
                        title="Penyesuaian Stok"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          setHistoryItem(item);
                          setIsHistoryModalOpen(true);
                        }}
                        className="p-1.5 hover:bg-[#F1F5F9] text-[#64748B] hover:text-[#84C163] rounded-lg transition cursor-pointer"
                        title="Riwayat Mutasi Stok"
                      >
                        <History className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="px-5 py-8 text-center text-[#94A3B8]">
                  Tidak ada data persediaan barang yang ditemukan.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal Adjust Stok */}
      <Modal
        title="Penyesuaian (Adjustment) Stok"
        open={isStockModalOpen}
        onCancel={() => setIsStockModalOpen(false)}
        footer={null}
        destroyOnClose
      >
        <Form form={form} layout="vertical" onFinish={handleStockAdjustment} className="mt-4">
          <Form.Item name="sku" label="Pilih Barang Inventaris" rules={[{ required: true, message: "Wajib dipilih" }]}>
            <Select placeholder="Pilih Item">
              {displayInventory.map((item) => (
                <Select.Option key={item.sku} value={item.sku}>
                  {item.sku} - {item.namaBarang} (Stok Saat Ini: {item.stokFisik} {item.satuan})
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item name="jenis" label="Jenis Transaksi Stok" rules={[{ required: true, message: "Wajib dipilih" }]}>
            <Select placeholder="Pilih Jenis">
              <Select.Option value="MASUK">Stok Masuk (Pembelian / Restock)</Select.Option>
              <Select.Option value="KELUAR">Stok Keluar (Rusak / Kadaluarsa / Adjustment)</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="jumlah" label="Jumlah (Qty)" rules={[{ required: true, message: "Wajib diisi" }]}>
            <InputNumber className="w-full" min={1} placeholder="Masukkan jumlah qty" />
          </Form.Item>
          <Form.Item name="catatan" label="Catatan / Alasan">
            <Input.TextArea placeholder="Contoh: Restock dari Supplier PT Greenfield" rows={3} />
          </Form.Item>
          <div className="flex justify-end gap-2 mt-6">
            <Button onClick={() => setIsStockModalOpen(false)}>Batal</Button>
            <Button
              type="primary"
              htmlType="submit"
              loading={isCreatingAdjustment}
              style={{ backgroundColor: "#337DBC", borderColor: "#337DBC" }}
            >
              Simpan Adjustment
            </Button>
          </div>
        </Form>
      </Modal>

      {/* Modal Riwayat Mutasi Stok */}
      <Modal
        title={
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-[#84C163]" />
            <span>Riwayat Mutasi Stok: {historyItem?.namaBarang}</span>
          </div>
        }
        open={isHistoryModalOpen}
        onCancel={() => setIsHistoryModalOpen(false)}
        footer={null}
        width={720}
      >
        {historyItem && (
          <div className="space-y-4 pt-2">
            <div className="grid grid-cols-3 gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200/80 text-xs">
              <div>
                <span className="text-slate-400 block font-medium">SKU Item:</span>
                <span className="font-mono font-bold text-slate-800">{historyItem.sku}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-medium">Lokasi Penyimpanan:</span>
                <span className="font-bold text-slate-800">{historyItem.lokasiGudang}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-medium">Stok Fisik Saat Ini:</span>
                <span className="font-extrabold text-[#337DBC]">
                  {historyItem.stokFisik.toLocaleString("id-ID")} {historyItem.satuan}
                </span>
              </div>
            </div>

            <div className="border border-slate-200/80 rounded-xl overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-slate-600 font-bold border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-2.5">Waktu & Ref</th>
                    <th className="px-4 py-2.5">Tipe Mutasi</th>
                    <th className="px-4 py-2.5 text-right">Perubahan Qty</th>
                    <th className="px-4 py-2.5 text-right">Saldo Akhir</th>
                    <th className="px-4 py-2.5">Catatan / Operator</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr className="hover:bg-slate-50/60">
                    <td className="px-4 py-2.5">
                      <div className="font-semibold text-slate-800">Hari ini, 14:20 WIB</div>
                      <div className="text-[10px] font-mono text-slate-400">TRX-POS-8921</div>
                    </td>
                    <td className="px-4 py-2.5">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700">
                        Penjualan Kasir
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-right font-bold text-rose-600">
                      -2 {historyItem.satuan}
                    </td>
                    <td className="px-4 py-2.5 text-right font-medium text-slate-800">
                      {historyItem.stokFisik.toLocaleString("id-ID")} {historyItem.satuan}
                    </td>
                    <td className="px-4 py-2.5 text-slate-600">
                      <div>Dipotong resep Es Kopi Susu</div>
                      <div className="text-[10px] text-slate-400">Kasir: Salsabila</div>
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-50/60">
                    <td className="px-4 py-2.5">
                      <div className="font-semibold text-slate-800">Kemarin, 09:15 WIB</div>
                      <div className="text-[10px] font-mono text-slate-400">PO-RESTOCK-041</div>
                    </td>
                    <td className="px-4 py-2.5">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700">
                        Pembelian Masuk
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-right font-bold text-emerald-600">
                      +10 {historyItem.satuan}
                    </td>
                    <td className="px-4 py-2.5 text-right font-medium text-slate-800">
                      {(historyItem.stokFisik + 2).toLocaleString("id-ID")} {historyItem.satuan}
                    </td>
                    <td className="px-4 py-2.5 text-slate-600">
                      <div>Penerimaan faktur supplier</div>
                      <div className="text-[10px] text-slate-400">Penerima: Rian Hidayat</div>
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-50/60">
                    <td className="px-4 py-2.5">
                      <div className="font-semibold text-slate-800">3 hari lalu, 18:00 WIB</div>
                      <div className="text-[10px] font-mono text-slate-400">OPN-AUDIT-012</div>
                    </td>
                    <td className="px-4 py-2.5">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700">
                        Stock Opname
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-right font-bold text-slate-600">
                      Penyesuaian
                    </td>
                    <td className="px-4 py-2.5 text-right font-medium text-slate-800">
                      {(historyItem.stokFisik - 8).toLocaleString("id-ID")} {historyItem.satuan}
                    </td>
                    <td className="px-4 py-2.5 text-slate-600">
                      <div>Hasil audit stok harian</div>
                      <div className="text-[10px] text-slate-400">Supervisor: Bayu W.</div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex justify-end pt-2">
              <Button onClick={() => setIsHistoryModalOpen(false)}>Tutup</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default MasterInventory;
