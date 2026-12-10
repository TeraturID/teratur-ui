import React, { useState } from "react";
import {
  Truck,
  Plus,
  Search,
  Filter,
  Phone,
  MapPin,
  Edit,
  Trash2,
  Building2,
  ShieldCheck,
  Clock,
} from "lucide-react";
import { Modal, Form, Input, Button, Tag, Popconfirm, message } from "antd";
import DashboardLayout from "../../../layouts/dashboard/default";
import { useSuppliers } from "../../../hooks/useSuppliers";

interface SupplierItem {
  id: string;
  name: string;
  picName: string;
  phone: string;
  email: string;
  address: string;
  category: string;
  leadTimeDays: number;
  paymentTerms: string;
  status: "Aktif" | "Nonaktif";
  notes?: string;
}

const DEFAULT_SUPPLIERS: SupplierItem[] = [
  {
    id: "SUP-001",
    name: "PT Greenfield Dairy Indonesia",
    picName: "Bambang Wijaya",
    phone: "0812-3456-7890",
    email: "orders@greenfields.co.id",
    address: "Kawasan Industri Cikarang Blok B-12, Bekasi",
    category: "Susu & Diary",
    leadTimeDays: 2,
    paymentTerms: "Tempo 14 Hari (TOP 14)",
    status: "Aktif",
    notes: "Pengiriman rutin tiap hari Selasa & Jumat pagi dengan armada pendingin.",
  },
  {
    id: "SUP-002",
    name: "Kopi Nusantara Roastery & Co.",
    picName: "Dewi Lestari",
    phone: "0819-8765-4321",
    email: "roastery@kopinusantara.id",
    address: "Jl. Ranggamalela No. 8, Dago, Bandung",
    category: "Biji Kopi",
    leadTimeDays: 3,
    paymentTerms: "Cash Before Delivery (CBD)",
    status: "Aktif",
    notes: "Roasting profil house blend medium-dark. Minimal order 10kg.",
  },
  {
    id: "SUP-003",
    name: "PT Packindo Utama Mandiri",
    picName: "Hendrik Tan",
    phone: "0821-4455-6677",
    email: "sales@packindoutama.com",
    address: "Jl. Daan Mogot Km. 19, Kalideres, Jakarta Barat",
    category: "Kemasan & Packaging",
    leadTimeDays: 5,
    paymentTerms: "Tempo 30 Hari (TOP 30)",
    status: "Aktif",
    notes: "Penyedia Paper cup 16oz cetak logo Teratur, seal cup, dan sedotan ramah lingkungan.",
  },
  {
    id: "SUP-004",
    name: "CV Aren Makmur Sejahtera",
    picName: "Supriyadi",
    phone: "0856-1122-3344",
    email: "arenmakmur@gmail.com",
    address: "Sentra Gula Semut, Lebak, Banten",
    category: "Sirup & Pemanis",
    leadTimeDays: 2,
    paymentTerms: "Transfer Bank COD",
    status: "Aktif",
    notes: "Gula aren cair murni organik tanpa bahan pengawet.",
  },
];

const MasterSuppliersPage: React.FC = () => {
  const [suppliers, setSuppliers] = useState<SupplierItem[]>(DEFAULT_SUPPLIERS);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  // Modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<SupplierItem | null>(null);

  const [addForm] = Form.useForm();
  const [editForm] = Form.useForm();

  // BE hook
  const { suppliers: beSuppliers, isLoadingSuppliers } = useSuppliers();

  const displayData: SupplierItem[] =
    beSuppliers && beSuppliers.length > 0
      ? beSuppliers.map((s) => ({
          id: s.id,
          name: s.name,
          picName: s.phone ? "PIC Vendor" : "-",
          phone: s.phone || "-",
          email: s.email || "-",
          address: "Gudang Distribusi Mitra",
          category: "Bahan Baku & Suplai",
          leadTimeDays: 2,
          paymentTerms: "Sesuai Kontrak",
          status: s.isActive !== false ? "Aktif" : "Nonaktif",
          notes: s.notes || "-",
        }))
      : suppliers;

  const filteredSuppliers = displayData.filter((sup) => {
    const matchSearch =
      sup.name.toLowerCase().includes(search.toLowerCase()) ||
      sup.picName.toLowerCase().includes(search.toLowerCase()) ||
      sup.phone.includes(search) ||
      sup.email.toLowerCase().includes(search.toLowerCase());
    const matchCat = categoryFilter === "All" || sup.category === categoryFilter;
    return matchSearch && matchCat;
  });

  const categories = ["All", ...Array.from(new Set(displayData.map((s) => s.category)))];

  const handleCreateSupplier = (values: any) => {
    const newItem: SupplierItem = {
      id: `SUP-${Date.now().toString().slice(-4)}`,
      name: values.name,
      picName: values.picName || "PIC Vendor",
      phone: values.phone || "-",
      email: values.email || "-",
      address: values.address || "-",
      category: values.category || "Bahan Baku & Suplai",
      leadTimeDays: Number(values.leadTimeDays) || 2,
      paymentTerms: values.paymentTerms || "Tempo 14 Hari",
      status: "Aktif",
      notes: values.notes || "",
    };
    setSuppliers([newItem, ...suppliers]);
    message.success(`Supplier "${values.name}" berhasil ditambahkan.`);
    setIsAddModalOpen(false);
    addForm.resetFields();
  };

  const handleUpdateSupplier = (values: any) => {
    if (!editingItem) return;
    setSuppliers(
      suppliers.map((s) =>
        s.id === editingItem.id
          ? {
              ...s,
              name: values.name,
              picName: values.picName,
              phone: values.phone,
              email: values.email,
              address: values.address,
              category: values.category,
              leadTimeDays: values.leadTimeDays,
              paymentTerms: values.paymentTerms,
              notes: values.notes,
            }
          : s
      )
    );
    message.success(`Data supplier "${values.name}" berhasil diperbarui.`);
    setIsEditModalOpen(false);
    setEditingItem(null);
  };

  const handleDelete = (id: string, name: string) => {
    setSuppliers(suppliers.filter((s) => s.id !== id));
    message.success(`Supplier "${name}" telah dihapus.`);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header Banner */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gradient-to-r from-[#337DBC]/10 to-[#84C163]/10 p-5 rounded-2xl border border-[#E9EDF3]">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-[#1E293B] flex items-center gap-2">
              <Truck className="w-6 h-6 text-[#337DBC]" />
              Master Supplier & Vendor Mitra
            </h1>
            <p className="text-sm text-[#64748B]">
              Kelola data rekanan pemasok bahan baku, kontak PIC pemesanan, dan waktu pengiriman (lead time).
            </p>
          </div>

          <Button
            type="primary"
            icon={<Plus className="w-4 h-4" />}
            style={{ backgroundColor: "#337DBC", borderColor: "#337DBC" }}
            className="rounded-xl font-bold"
            onClick={() => setIsAddModalOpen(true)}
          >
            Tambah Supplier Baru
          </Button>
        </div>

        {/* Top Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Mitra Supplier Aktif</div>
              <div className="text-2xl font-black text-slate-800 mt-1">{displayData.length} Rekanan</div>
              <div className="text-xs text-[#2E7D32] font-semibold mt-1">100% Terverifikasi</div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#337DBC] flex items-center justify-center font-bold">
              <Building2 className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Rata-Rata Lead Time</div>
              <div className="text-2xl font-black text-[#84C163] mt-1">2.4 Hari</div>
              <div className="text-xs text-slate-500 font-medium mt-1">Estimasi kirim ke outlet</div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#84C163] flex items-center justify-center font-bold">
              <Clock className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Syarat Pembayaran</div>
              <div className="text-2xl font-black text-slate-800 mt-1">TOP 14 - 30 Hari</div>
              <div className="text-xs text-slate-500 font-medium mt-1">Arus kas operasional terjaga</div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              <ShieldCheck className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative flex-1 w-full sm:max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari supplier, PIC, atau nomor kontak..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#337DBC]/30 focus:border-[#337DBC]"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-700 bg-white focus:outline-none focus:border-[#337DBC] w-full sm:w-auto"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c === "All" ? "Semua Kategori Bahan" : c}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Table List of Suppliers */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-700">
              <thead className="bg-slate-50 border-b border-slate-200/80 text-xs font-bold text-slate-500 uppercase tracking-wider">
                <tr>
                  <th className="px-5 py-3.5">Nama Vendor / Supplier</th>
                  <th className="px-5 py-3.5">PIC & Kontak</th>
                  <th className="px-5 py-3.5">Kategori Pasokan</th>
                  <th className="px-5 py-3.5 text-center">Lead Time</th>
                  <th className="px-5 py-3.5">Term of Payment</th>
                  <th className="px-5 py-3.5 text-center">Status</th>
                  <th className="px-5 py-3.5 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {isLoadingSuppliers ? (
                  <tr>
                    <td colSpan={7} className="px-5 py-8 text-center text-slate-400">
                      Memuat daftar supplier dari server...
                    </td>
                  </tr>
                ) : filteredSuppliers.length > 0 ? (
                  filteredSuppliers.map((s) => (
                    <tr key={s.id} className="hover:bg-slate-50/80 transition">
                      <td className="px-5 py-4">
                        <div className="font-bold text-slate-900">{s.name}</div>
                        <div className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3" /> {s.address}
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="text-xs font-semibold text-slate-800">{s.picName}</div>
                        <div className="text-xs text-[#337DBC] font-mono flex items-center gap-1 mt-0.5">
                          <Phone className="w-3 h-3" /> {s.phone}
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <Tag color="blue" className="rounded-full font-medium text-xs">
                          {s.category}
                        </Tag>
                      </td>
                      <td className="px-5 py-4 text-center">
                        <span className="font-bold text-slate-800">{s.leadTimeDays} Hari</span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-xs font-medium text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md">
                          {s.paymentTerms}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-center">
                        <Tag color={s.status === "Aktif" ? "success" : "default"} className="rounded-full font-bold">
                          {s.status}
                        </Tag>
                      </td>
                      <td className="px-5 py-4 text-center">
                        <div className="inline-flex items-center justify-center gap-1.5">
                          <button
                            onClick={() => {
                              setEditingItem(s);
                              editForm.setFieldsValue(s);
                              setIsEditModalOpen(true);
                            }}
                            className="p-1.5 text-slate-500 hover:text-[#337DBC] hover:bg-slate-100 rounded-lg transition cursor-pointer"
                            title="Edit Data Supplier"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <Popconfirm
                            title="Hapus Supplier?"
                            description={`Hapus vendor "${s.name}"?`}
                            onConfirm={() => handleDelete(s.id, s.name)}
                            okText="Hapus"
                            cancelText="Batal"
                            okButtonProps={{ danger: true }}
                          >
                            <button
                              className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer"
                              title="Hapus Supplier"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </Popconfirm>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="px-5 py-12 text-center text-slate-400">
                      Tidak ada mitra supplier yang sesuai kriteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal Tambah Supplier */}
        <Modal
          title="Tambah Mitra Supplier Baru"
          open={isAddModalOpen}
          onCancel={() => setIsAddModalOpen(false)}
          footer={null}
        >
          <Form form={addForm} layout="vertical" onFinish={handleCreateSupplier} className="mt-4">
            <Form.Item name="name" label="Nama Perusahaan / Supplier" rules={[{ required: true, message: "Wajib diisi" }]}>
              <Input placeholder="Contoh: PT Greenfield Dairy Indonesia" />
            </Form.Item>
            <div className="grid grid-cols-2 gap-3">
              <Form.Item name="picName" label="Nama PIC / Sales" rules={[{ required: true, message: "Wajib diisi" }]}>
                <Input placeholder="Contoh: Bambang Wijaya" />
              </Form.Item>
              <Form.Item name="category" label="Kategori Pasokan" rules={[{ required: true, message: "Wajib diisi" }]}>
                <Input placeholder="Contoh: Susu & Diary" />
              </Form.Item>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Form.Item name="phone" label="No. Telepon / WhatsApp" rules={[{ required: true, message: "Wajib diisi" }]}>
                <Input placeholder="Contoh: 0812-3456-7890" />
              </Form.Item>
              <Form.Item name="email" label="Email Pemesanan">
                <Input placeholder="orders@vendor.com" />
              </Form.Item>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Form.Item name="leadTimeDays" label="Lead Time Kirim (Hari)" rules={[{ required: true, message: "Wajib diisi" }]}>
                <Input type="number" min={1} placeholder="2" />
              </Form.Item>
              <Form.Item name="paymentTerms" label="Syarat Pembayaran (TOP)">
                <Input placeholder="Contoh: Tempo 14 Hari" />
              </Form.Item>
            </div>
            <Form.Item name="address" label="Alamat Kantor / Gudang">
              <Input.TextArea placeholder="Alamat lengkap supplier..." rows={2} />
            </Form.Item>
            <Form.Item name="notes" label="Catatan Tambahan">
              <Input.TextArea placeholder="Minimal order, jadwal pengiriman, dll." rows={2} />
            </Form.Item>
            <div className="flex justify-end gap-2 pt-2">
              <Button onClick={() => setIsAddModalOpen(false)}>Batal</Button>
              <Button type="primary" htmlType="submit" style={{ backgroundColor: "#337DBC", borderColor: "#337DBC" }}>
                Simpan Supplier
              </Button>
            </div>
          </Form>
        </Modal>

        {/* Modal Edit Supplier */}
        <Modal
          title="Edit Data Mitra Supplier"
          open={isEditModalOpen}
          onCancel={() => setIsEditModalOpen(false)}
          footer={null}
        >
          <Form form={editForm} layout="vertical" onFinish={handleUpdateSupplier} className="mt-4">
            <Form.Item name="name" label="Nama Perusahaan / Supplier" rules={[{ required: true, message: "Wajib diisi" }]}>
              <Input />
            </Form.Item>
            <div className="grid grid-cols-2 gap-3">
              <Form.Item name="picName" label="Nama PIC / Sales">
                <Input />
              </Form.Item>
              <Form.Item name="category" label="Kategori Pasokan">
                <Input />
              </Form.Item>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Form.Item name="phone" label="No. Telepon / WhatsApp">
                <Input />
              </Form.Item>
              <Form.Item name="email" label="Email Pemesanan">
                <Input />
              </Form.Item>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Form.Item name="leadTimeDays" label="Lead Time Kirim (Hari)">
                <Input type="number" min={1} />
              </Form.Item>
              <Form.Item name="paymentTerms" label="Syarat Pembayaran (TOP)">
                <Input />
              </Form.Item>
            </div>
            <Form.Item name="address" label="Alamat Kantor / Gudang">
              <Input.TextArea rows={2} />
            </Form.Item>
            <Form.Item name="notes" label="Catatan Tambahan">
              <Input.TextArea rows={2} />
            </Form.Item>
            <div className="flex justify-end gap-2 pt-2">
              <Button onClick={() => setIsEditModalOpen(false)}>Batal</Button>
              <Button type="primary" htmlType="submit" style={{ backgroundColor: "#337DBC", borderColor: "#337DBC" }}>
                Perbarui Data
              </Button>
            </div>
          </Form>
        </Modal>
      </div>
    </DashboardLayout>
  );
};

export default MasterSuppliersPage;
