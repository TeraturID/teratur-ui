import React, { useState } from "react";
import {
  Warehouse,
  Plus,
  Search,
  Thermometer,
  MapPin,
  Edit,
  Trash2,
  User,
} from "lucide-react";
import { Modal, Form, Input, InputNumber, Button, Progress, Tag, Popconfirm, message } from "antd";
import DashboardLayout from "../../../layouts/dashboard/default";

interface WarehouseItem {
  id: string;
  name: string;
  code: string;
  type: "Central Dry Storage" | "Cold Storage / Chiller" | "Front Bar Station" | "Packaging Area";
  location: string;
  picName: string;
  temperature?: string;
  capacityUsedPercent: number;
  totalSku: number;
  status: "Aktif" | "Maintenance";
  notes?: string;
}

const DEFAULT_WAREHOUSES: WarehouseItem[] = [
  {
    id: "WH-01",
    name: "Gudang Bahan Baku Utama (Dry Central)",
    code: "GUD-DRY-01",
    type: "Central Dry Storage",
    location: "Lantai 1 - Area Belakang Outlet",
    picName: "Rian Hidayat",
    temperature: "24°C (Suhu Ruang)",
    capacityUsedPercent: 78,
    totalSku: 32,
    status: "Aktif",
    notes: "Penyimpanan biji kopi, sirup konsentrat, bubuk flavor, gula semut.",
  },
  {
    id: "WH-02",
    name: "Chiller & Cold Storage Utama",
    code: "GUD-COLD-01",
    type: "Cold Storage / Chiller",
    location: "Lantai 1 - Walk-in Refrigerator",
    picName: "Bayu Wicaksono",
    temperature: "3°C - 5°C (Chilled)",
    capacityUsedPercent: 62,
    totalSku: 14,
    status: "Aktif",
    notes: "Susu segar pasteurisasi, whipped cream, butter, frozen pastry sheet.",
  },
  {
    id: "WH-03",
    name: "Bar Front Preparation Storage",
    code: "GUD-BAR-01",
    type: "Front Bar Station",
    location: "Lantai 1 - Meja Bar Kasir",
    picName: "Salsabila Putri",
    temperature: "Suhu AC Ruang",
    capacityUsedPercent: 45,
    totalSku: 24,
    status: "Aktif",
    notes: "Persediaan fast-moving siap pakai untuk order kasir saat jam operasional.",
  },
  {
    id: "WH-04",
    name: "Gudang Packaging & Supplies",
    code: "GUD-PKG-01",
    type: "Packaging Area",
    location: "Lantai Mezzanine - Ruang B-2",
    picName: "Rian Hidayat",
    temperature: "Suhu Ruang",
    capacityUsedPercent: 54,
    totalSku: 12,
    status: "Aktif",
    notes: "Paper cup, plastik takeaway eco, seal roll, tissue, sedotan bambu.",
  },
];

const MasterWarehousesPage: React.FC = () => {
  const [warehouses, setWarehouses] = useState<WarehouseItem[]>(DEFAULT_WAREHOUSES);
  const [search, setSearch] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<WarehouseItem | null>(null);

  const [addForm] = Form.useForm();
  const [editForm] = Form.useForm();

  const filteredWarehouses = warehouses.filter(
    (w) =>
      w.name.toLowerCase().includes(search.toLowerCase()) ||
      w.code.toLowerCase().includes(search.toLowerCase()) ||
      w.picName.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreate = (values: any) => {
    const newItem: WarehouseItem = {
      id: `WH-0${warehouses.length + 1}`,
      name: values.name,
      code: values.code || `GUD-0${warehouses.length + 1}`,
      type: values.type || "Central Dry Storage",
      location: values.location || "Outlet Teratur",
      picName: values.picName || "Store Manager",
      temperature: values.temperature || "Suhu Ruang",
      capacityUsedPercent: Number(values.capacityUsedPercent) || 30,
      totalSku: Number(values.totalSku) || 10,
      status: "Aktif",
      notes: values.notes || "",
    };
    setWarehouses([...warehouses, newItem]);
    message.success(`Gudang "${values.name}" berhasil ditambahkan.`);
    setIsAddModalOpen(false);
    addForm.resetFields();
  };

  const handleUpdate = (values: any) => {
    if (!editingItem) return;
    setWarehouses(
      warehouses.map((w) =>
        w.id === editingItem.id
          ? {
              ...w,
              name: values.name,
              code: values.code,
              type: values.type,
              location: values.location,
              picName: values.picName,
              temperature: values.temperature,
              capacityUsedPercent: values.capacityUsedPercent,
              notes: values.notes,
            }
          : w
      )
    );
    message.success(`Data gudang "${values.name}" berhasil diperbarui.`);
    setIsEditModalOpen(false);
    setEditingItem(null);
  };

  const handleDelete = (id: string, name: string) => {
    setWarehouses(warehouses.filter((w) => w.id !== id));
    message.success(`Gudang "${name}" berhasil dihapus.`);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gradient-to-r from-[#63B7B0]/10 to-[#337DBC]/10 p-5 rounded-2xl border border-[#E9EDF3]">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-[#1E293B] flex items-center gap-2">
              <Warehouse className="w-6 h-6 text-[#63B7B0]" />
              Master Gudang & Lokasi Simpan
            </h1>
            <p className="text-sm text-[#64748B]">
              Kelola titik penyimpanan bahan baku, monitor kapasitas ruang, suhu chiller, dan penanggung jawab gudang.
            </p>
          </div>

          <Button
            type="primary"
            icon={<Plus className="w-4 h-4" />}
            style={{ backgroundColor: "#337DBC", borderColor: "#337DBC" }}
            className="rounded-xl font-bold"
            onClick={() => setIsAddModalOpen(true)}
          >
            Tambah Gudang Baru
          </Button>
        </div>

        {/* Search Bar */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs max-w-md">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari nama gudang, kode, atau PIC..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#337DBC]/30 focus:border-[#337DBC]"
            />
          </div>
        </div>

        {/* Warehouse Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredWarehouses.map((w) => (
            <div
              key={w.id}
              className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between hover:shadow-md transition"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 bg-slate-100 text-[#337DBC] rounded-md">
                    {w.code}
                  </span>
                  <Tag color={w.status === "Aktif" ? "success" : "warning"} className="rounded-full font-bold">
                    {w.status}
                  </Tag>
                </div>

                <h3 className="font-bold text-slate-900 text-base mb-1">{w.name}</h3>
                <div className="text-xs text-slate-500 flex items-center gap-1 mb-3">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" /> {w.location}
                </div>

                {w.temperature && (
                  <div className="flex items-center gap-1.5 text-xs text-slate-600 bg-slate-50 p-2 rounded-xl mb-3">
                    <Thermometer className="w-4 h-4 text-blue-500" />
                    <span>{w.temperature}</span>
                  </div>
                )}

                {/* Capacity Progress */}
                <div className="space-y-1 mb-4">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500 font-medium">Kapasitas Terpakai</span>
                    <span className="font-bold text-slate-800">{w.capacityUsedPercent}%</span>
                  </div>
                  <Progress
                    percent={w.capacityUsedPercent}
                    showInfo={false}
                    strokeColor={w.capacityUsedPercent > 80 ? "#DC2626" : "#84C163"}
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <div className="flex items-center gap-1">
                  <User className="w-3.5 h-3.5" />
                  <span className="font-medium text-slate-700">{w.picName}</span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => {
                      setEditingItem(w);
                      editForm.setFieldsValue(w);
                      setIsEditModalOpen(true);
                    }}
                    className="p-1 hover:text-[#337DBC] rounded transition cursor-pointer"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                  <Popconfirm
                    title="Hapus Gudang?"
                    description={`Hapus lokasi ${w.name}?`}
                    onConfirm={() => handleDelete(w.id, w.name)}
                    okText="Hapus"
                    cancelText="Batal"
                    okButtonProps={{ danger: true }}
                  >
                    <button className="p-1 hover:text-rose-600 rounded transition cursor-pointer">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </Popconfirm>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Tambah Gudang */}
        <Modal
          title="Tambah Lokasi Gudang Baru"
          open={isAddModalOpen}
          onCancel={() => setIsAddModalOpen(false)}
          footer={null}
        >
          <Form form={addForm} layout="vertical" onFinish={handleCreate} className="mt-4">
            <Form.Item name="name" label="Nama Gudang / Lokasi Simpan" rules={[{ required: true, message: "Wajib diisi" }]}>
              <Input placeholder="Contoh: Chiller Susu & Olahan Bar Depan" />
            </Form.Item>
            <div className="grid grid-cols-2 gap-3">
              <Form.Item name="code" label="Kode Gudang" rules={[{ required: true, message: "Wajib diisi" }]}>
                <Input placeholder="Contoh: GUD-CHL-02" />
              </Form.Item>
              <Form.Item name="picName" label="PIC Penanggung Jawab" rules={[{ required: true, message: "Wajib diisi" }]}>
                <Input placeholder="Contoh: Bayu Wicaksono" />
              </Form.Item>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Form.Item name="location" label="Posisi / Letak Fisik">
                <Input placeholder="Contoh: Lantai 1 Meja Bar" />
              </Form.Item>
              <Form.Item name="temperature" label="Pengaturan Suhu">
                <Input placeholder="Contoh: 3°C - 5°C" />
              </Form.Item>
            </div>
            <Form.Item name="capacityUsedPercent" label="Estimasi Kapasitas Awal (%)">
              <InputNumber min={0} max={100} className="w-full" placeholder="30" />
            </Form.Item>
            <Form.Item name="notes" label="Catatan Jenis Barang yang Disimpan">
              <Input.TextArea placeholder="Daftar SKU atau ketentuan penyimpanan..." rows={2} />
            </Form.Item>
            <div className="flex justify-end gap-2 pt-2">
              <Button onClick={() => setIsAddModalOpen(false)}>Batal</Button>
              <Button type="primary" htmlType="submit" style={{ backgroundColor: "#337DBC", borderColor: "#337DBC" }}>
                Simpan Gudang
              </Button>
            </div>
          </Form>
        </Modal>

        {/* Modal Edit Gudang */}
        <Modal
          title="Edit Data Gudang"
          open={isEditModalOpen}
          onCancel={() => setIsEditModalOpen(false)}
          footer={null}
        >
          <Form form={editForm} layout="vertical" onFinish={handleUpdate} className="mt-4">
            <Form.Item name="name" label="Nama Gudang / Lokasi Simpan" rules={[{ required: true, message: "Wajib diisi" }]}>
              <Input />
            </Form.Item>
            <div className="grid grid-cols-2 gap-3">
              <Form.Item name="code" label="Kode Gudang">
                <Input />
              </Form.Item>
              <Form.Item name="picName" label="PIC Penanggung Jawab">
                <Input />
              </Form.Item>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Form.Item name="location" label="Posisi / Letak Fisik">
                <Input />
              </Form.Item>
              <Form.Item name="temperature" label="Pengaturan Suhu">
                <Input />
              </Form.Item>
            </div>
            <Form.Item name="capacityUsedPercent" label="Kapasitas Terpakai (%)">
              <InputNumber min={0} max={100} className="w-full" />
            </Form.Item>
            <Form.Item name="notes" label="Catatan">
              <Input.TextArea rows={2} />
            </Form.Item>
            <div className="flex justify-end gap-2 pt-2">
              <Button onClick={() => setIsEditModalOpen(false)}>Batal</Button>
              <Button type="primary" htmlType="submit" style={{ backgroundColor: "#337DBC", borderColor: "#337DBC" }}>
                Perbarui
              </Button>
            </div>
          </Form>
        </Modal>
      </div>
    </DashboardLayout>
  );
};

export default MasterWarehousesPage;
