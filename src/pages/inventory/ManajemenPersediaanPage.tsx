import React, { useState } from "react";
import {
  Boxes,
  ArrowLeftRight,
  ClipboardCheck,
  Trash2,
  Plus,
  Search,
  Download,
  Building2,
  FileSpreadsheet,
  FileText,
  Clock,
  ArrowRight,
  Check,
  X,
} from "lucide-react";
import {
  Table,
  Tag,
  Input,
  Select,
  Button,
  Modal,
  Form,
  InputNumber,
  Dropdown,
} from "antd";
import type { MenuProps } from "antd";
import { toast } from "sonner";
import DashboardLayout from "../../layouts/dashboard/default";
import { useTransfers } from "../../hooks/useTransfers";
import { useOpnames } from "../../hooks/useOpnames";
import { useWastes } from "../../hooks/useWastes";
import { useIngredients } from "../../hooks/useIngredients";

// ===================== TYPES =====================
interface TransferItem {
  id: string;
  noTransfer: string;
  waktu: string;
  gudangAsal: string;
  gudangTujuan: string;
  namaBarang: string;
  jumlah: number;
  satuan: string;
  petugas: string;
  status: "Selesai" | "Dalam Pengiriman" | "Dibatalkan";
}

interface StockOpnameItem {
  id: string;
  tanggal: string;
  kodeBarang: string;
  namaBarang: string;
  stokSistem: number;
  stokFisik: number;
  selisih: number;
  satuan: string;
  keterangan: string;
  petugas: string;
  status: "Disetujui" | "Pending Review";
}

interface WasteItem {
  id: string;
  tanggal: string;
  namaBarang: string;
  jumlah: number;
  satuan: string;
  alasan: "Kadaluwarsa" | "Rusak / Pecah" | "Hasil Trial/Gagal" | "Hilang";
  kerugianRp: number;
  petugas: string;
}

// ===================== MOCK DATA =====================
const mockTransfers: TransferItem[] = [
  {
    id: "TRF-001",
    noTransfer: "TRF/20260802/01",
    waktu: "02 Agu 2026, 11:30 WIB",
    gudangAsal: "Gudang Utama (Central)",
    gudangTujuan: "Outlet Sudirman (Flagship)",
    namaBarang: "Biji Kopi Arabika Gayo",
    jumlah: 15,
    satuan: "kg",
    petugas: "Rian Hidayat",
    status: "Selesai",
  },
  {
    id: "TRF-002",
    noTransfer: "TRF/20260802/02",
    waktu: "02 Agu 2026, 14:10 WIB",
    gudangAsal: "Gudang Utama (Central)",
    gudangTujuan: "Outlet BSD Tangerang",
    namaBarang: "Paper Cup 12oz Eco",
    jumlah: 500,
    satuan: "pcs",
    petugas: "Rian Hidayat",
    status: "Dalam Pengiriman",
  },
];

const mockOpnames: StockOpnameItem[] = [
  {
    id: "SO-001",
    tanggal: "01 Agu 2026",
    kodeBarang: "BHN-002",
    namaBarang: "Susu UHT Full Cream (1L)",
    stokSistem: 12,
    stokFisik: 8,
    selisih: -4,
    satuan: "karton",
    keterangan: "Bocor pada dus kemasan luar",
    petugas: "Julian Firmansyah",
    status: "Disetujui",
  },
  {
    id: "SO-002",
    tanggal: "02 Agu 2026",
    kodeBarang: "BHN-003",
    namaBarang: "Sirup Karamel Monin (700ml)",
    stokSistem: 10,
    stokFisik: 12,
    selisih: 2,
    satuan: "botol",
    keterangan: "Barang bonus dari supplier belum dicatat",
    petugas: "Julian Firmansyah",
    status: "Pending Review",
  },
];

const mockWastes: WasteItem[] = [
  {
    id: "WST-001",
    tanggal: "31 Jul 2026",
    namaBarang: "Croissant Ready-to-Bake",
    jumlah: 5,
    satuan: "pcs",
    alasan: "Kadaluwarsa",
    kerugianRp: 75000,
    petugas: "Siti Rahma",
  },
  {
    id: "WST-002",
    tanggal: "02 Agu 2026",
    namaBarang: "Sirup Vanilla 700ml",
    jumlah: 1,
    satuan: "botol",
    alasan: "Rusak / Pecah",
    kerugianRp: 145000,
    petugas: "Budi Santoso",
  },
];

const ManajemenPersediaanContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"transfer" | "opname" | "waste">(
    "transfer",
  );
  const [localTransfers, setLocalTransfers] = useState<TransferItem[]>(mockTransfers);
  const [localOpnames, setLocalOpnames] = useState<StockOpnameItem[]>(mockOpnames);
  const [localWastes, setLocalWastes] = useState<WasteItem[]>(mockWastes);
  const [search, setSearch] = useState("");

  // Koneksi BE via hooks
  const { transfers: beTransfers, createTransfer } = useTransfers();
  const { opnames: beOpnames, createOpname } = useOpnames();
  const { wastes: beWastes, recordWaste } = useWastes();
  const { ingredients } = useIngredients();

  const transfers: TransferItem[] =
    beTransfers && beTransfers.length > 0
      ? beTransfers.map((t) => ({
          id: t.id,
          noTransfer: t.noTransfer || `TRF-${t.id.slice(0, 6)}`,
          waktu: new Date(t.createdAt).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "short",
            year: "numeric",
          }),
          gudangAsal: (t as any).fromWarehouseName || "Gudang Utama",
          gudangTujuan: (t as any).toWarehouseName || "Outlet Teratur",
          namaBarang: (t as any).lines?.[0] ? `Transfer (${(t as any).lines.length} Item)` : "Transfer Stok",
          jumlah: (t as any).lines?.[0]?.qty ? Number((t as any).lines[0].qty) : 1,
          satuan: ((t as any).lines?.[0]?.uom as string) || "item",
          petugas: t.actorName || "Julian Firmansyah",
          status:
            t.status === "completed"
              ? "Selesai"
              : t.status === "in_transit"
              ? "Dalam Pengiriman"
              : "Dibatalkan",
        }))
      : localTransfers;

  const opnames: StockOpnameItem[] =
    beOpnames && beOpnames.length > 0
      ? beOpnames.map((o) => ({
          id: o.id,
          tanggal: new Date(o.createdAt).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "short",
            year: "numeric",
          }),
          kodeBarang: (o as any).itemSku || `ITM-${o.itemId?.slice(0, 5) || "01"}`,
          namaBarang: (o as any).itemName || "Bahan Baku",
          stokSistem: Number(o.systemQty) || 0,
          stokFisik: Number(o.physicalQty) || 0,
          selisih: Number(o.varianceQty) || 0,
          satuan: o.uom,
          keterangan: o.notes || "-",
          petugas: o.actorName || "Julian Firmansyah",
          status: o.status === "approved" ? "Disetujui" : "Pending Review",
        }))
      : localOpnames;

  const wastes: WasteItem[] =
    beWastes && beWastes.length > 0
      ? beWastes.map((w) => {
          const reasonMap: Record<string, WasteItem["alasan"]> = {
            expired: "Kadaluwarsa",
            damaged: "Rusak / Pecah",
            trial_fail: "Hasil Trial/Gagal",
            lost: "Hilang",
          };
          return {
            id: w.id,
            tanggal: new Date(w.createdAt).toLocaleDateString("id-ID", {
              day: "numeric",
              month: "short",
              year: "numeric",
            }),
            namaBarang: w.itemName || "Bahan Inventaris",
            jumlah: Number(w.qty) || 0,
            satuan: w.uom,
            alasan: reasonMap[w.reason] || "Rusak / Pecah",
            kerugianRp: Number(w.lossIdr) || 0,
            petugas: w.actorName || "Julian Firmansyah",
          };
        })
      : localWastes;

  // Modals state
  const [isTransferModalOpen, setIsTransferModalOpen] = useState(false);
  const [isOpnameModalOpen, setIsOpnameModalOpen] = useState(false);
  const [isWasteModalOpen, setIsWasteModalOpen] = useState(false);

  const [transferForm] = Form.useForm();
  const [opnameForm] = Form.useForm();
  const [wasteForm] = Form.useForm();

  // Handlers
  const handleAddTransfer = async (values: any) => {
    try {
      const targetIng = ingredients.find((i) => i.name.toLowerCase().includes((values.namaBarang || "").toLowerCase()));
      await createTransfer({
        fromWarehouseId: values.gudangAsal || "default-from",
        toWarehouseId: values.gudangTujuan || "default-to",
        notes: `Transfer ${values.namaBarang}`,
        lines: [
          {
            itemType: "ingredient",
            itemId: targetIng?.id || "temp-id",
            qty: Number(values.jumlah) || 1,
            uom: (values.satuan as any) || "pcs",
          },
        ],
      });
      toast.success("Transfer stok berhasil didaftarkan ke server!");
    } catch {
      const newItem: TransferItem = {
        id: `TRF-00${transfers.length + 1}`,
        noTransfer: `TRF/20260802/0${transfers.length + 1}`,
        waktu: "Baru saja",
        gudangAsal: values.gudangAsal,
        gudangTujuan: values.gudangTujuan,
        namaBarang: values.namaBarang,
        jumlah: values.jumlah,
        satuan: values.satuan,
        petugas: "Julian Firmansyah",
        status: "Dalam Pengiriman",
      };
      setLocalTransfers([newItem, ...localTransfers]);
      toast.info("Transfer stok dicatat secara lokal.");
    }
    setIsTransferModalOpen(false);
    transferForm.resetFields();
  };

  const handleAddOpname = async (values: any) => {
    const selisih = values.stokFisik - values.stokSistem;
    try {
      const targetIng = ingredients.find(
        (i) => i.sku === values.kodeBarang || i.name.toLowerCase().includes((values.namaBarang || "").toLowerCase())
      );
      await createOpname({
        itemType: "ingredient",
        itemId: targetIng?.id || "temp-ing-id",
        physicalQty: Number(values.stokFisik) || 0,
        uom: (values.satuan as any) || "pcs",
        notes: values.keterangan,
      });
      toast.success("Catatan stock opname berhasil dikirim!");
    } catch {
      const newItem: StockOpnameItem = {
        id: `SO-00${opnames.length + 1}`,
        tanggal: "Hari ini",
        kodeBarang: values.kodeBarang,
        namaBarang: values.namaBarang,
        stokSistem: values.stokSistem,
        stokFisik: values.stokFisik,
        selisih,
        satuan: values.satuan,
        keterangan: values.keterangan || "-",
        petugas: "Julian Firmansyah",
        status: "Pending Review",
      };
      setLocalOpnames([newItem, ...localOpnames]);
      toast.info("Stock opname dicatat secara lokal.");
    }
    setIsOpnameModalOpen(false);
    opnameForm.resetFields();
  };

  const handleAddWaste = async (values: any) => {
    const reasonToApiMap: Record<string, "expired" | "damaged" | "trial_fail" | "lost"> = {
      Kadaluwarsa: "expired",
      "Rusak / Pecah": "damaged",
      "Hasil Trial/Gagal": "trial_fail",
      Hilang: "lost",
    };
    try {
      const targetIng = ingredients.find((i) => i.name.toLowerCase().includes((values.namaBarang || "").toLowerCase()));
      await recordWaste({
        itemType: "ingredient",
        itemId: targetIng?.id || "temp-waste-id",
        qty: Number(values.jumlah) || 1,
        uom: (values.satuan as any) || "pcs",
        reason: reasonToApiMap[values.alasan] || "damaged",
        lossIdr: Number(values.kerugianRp) || 0,
      });
      toast.success("Barang rusak/kadaluwarsa berhasil dicatat ke sistem!");
    } catch {
      const newItem: WasteItem = {
        id: `WST-00${wastes.length + 1}`,
        tanggal: "Hari ini",
        namaBarang: values.namaBarang,
        jumlah: values.jumlah,
        satuan: values.satuan,
        alasan: values.alasan,
        kerugianRp: values.kerugianRp,
        petugas: "Julian Firmansyah",
      };
      setLocalWastes([newItem, ...localWastes]);
      toast.info("Data waste disimpan secara lokal.");
    }
    setIsWasteModalOpen(false);
    wasteForm.resetFields();
  };

  const exportMenuItems: MenuProps["items"] = [
    {
      key: "excel",
      icon: <FileSpreadsheet className="w-4 h-4 text-[#2E7D32]" />,
      label: "Export Excel (.xlsx)",
    },
    {
      key: "pdf",
      icon: <FileText className="w-4 h-4 text-[#DC2626]" />,
      label: "Export PDF (.pdf)",
    },
  ];

  // Transfer Columns
  const transferColumns = [
    {
      title: "No. Transfer",
      dataIndex: "noTransfer",
      key: "noTransfer",
      render: (no: string, record: TransferItem) => (
        <div>
          <span className="font-mono font-bold text-xs text-[#337DBC]">
            {no}
          </span>
          <div className="text-[10px] text-[#94A3B8] flex items-center gap-1 mt-0.5">
            <Clock className="w-3 h-3 text-[#94A3B8]" /> {record.waktu}
          </div>
        </div>
      ),
    },
    {
      title: "Rute Transfer Gudang",
      key: "rute",
      render: (_: any, record: TransferItem) => (
        <div className="text-xs">
          <div className="flex items-center gap-1.5 text-[#1E293B] font-semibold">
            <Building2 className="w-3.5 h-3.5 text-[#94A3B8]" />{" "}
            {record.gudangAsal}
            <ArrowRight className="w-3.5 h-3.5 text-[#337DBC]" />
            <span className="text-[#337DBC]">{record.gudangTujuan}</span>
          </div>
        </div>
      ),
    },
    {
      title: "Barang & Jumlah",
      key: "barang",
      render: (_: any, record: TransferItem) => (
        <div className="text-xs">
          <div className="font-bold text-[#1E293B]">{record.namaBarang}</div>
          <div className="text-[#2E7D32] font-semibold">
            {record.jumlah} {record.satuan}
          </div>
        </div>
      ),
    },
    {
      title: "Petugas",
      dataIndex: "petugas",
      key: "petugas",
      render: (p: string) => (
        <span className="text-xs text-[#64748B]">{p}</span>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (st: TransferItem["status"]) => {
        const color =
          st === "Selesai"
            ? "success"
            : st === "Dalam Pengiriman"
              ? "processing"
              : "error";
        return (
          <Tag color={color} className="rounded-full font-bold">
            {st}
          </Tag>
        );
      },
    },
    {
      title: "Aksi Manajer",
      key: "aksi",
      render: (_: any, record: TransferItem) => (
        <div className="flex items-center gap-1.5">
          {record.status === "Dalam Pengiriman" ? (
            <>
              <button
                onClick={() => {
                  setLocalTransfers((prev) =>
                    prev.map((t) => (t.id === record.id ? { ...t, status: "Selesai" } : t))
                  );
                  toast.success(`Transfer ${record.noTransfer} berhasil diselesaikan & diterima di gudang tujuan.`);
                }}
                className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold text-xs rounded-lg flex items-center gap-1 transition cursor-pointer"
                title="Terima dan Selesaikan"
              >
                <Check className="w-3.5 h-3.5" /> Terima
              </button>
              <button
                onClick={() => {
                  setLocalTransfers((prev) =>
                    prev.map((t) => (t.id === record.id ? { ...t, status: "Dibatalkan" } : t))
                  );
                  toast.error(`Transfer ${record.noTransfer} dibatalkan.`);
                }}
                className="px-2 py-1 bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold text-xs rounded-lg flex items-center gap-1 transition cursor-pointer"
                title="Batalkan Transfer"
              >
                <X className="w-3.5 h-3.5" /> Batal
              </button>
            </>
          ) : (
            <span className="text-xs text-slate-400 italic">Selesai diproses</span>
          )}
        </div>
      ),
    },
  ];

  // Opname Columns
  const opnameColumns = [
    {
      title: "Barang & Kode",
      dataIndex: "namaBarang",
      key: "namaBarang",
      render: (nama: string, record: StockOpnameItem) => (
        <div>
          <div className="font-bold text-xs text-[#1E293B]">{nama}</div>
          <div className="text-[10px] text-[#94A3B8] font-mono">
            {record.kodeBarang} • {record.tanggal}
          </div>
        </div>
      ),
    },
    {
      title: "Stok Sistem vs Fisik",
      key: "stok",
      render: (_: any, record: StockOpnameItem) => (
        <div className="text-xs space-y-0.5">
          <div className="text-[#64748B]">
            Sistem:{" "}
            <span className="font-semibold">
              {record.stokSistem} {record.satuan}
            </span>
          </div>
          <div className="text-[#1E293B]">
            Fisik:{" "}
            <span className="font-bold">
              {record.stokFisik} {record.satuan}
            </span>
          </div>
        </div>
      ),
    },
    {
      title: "Selisih Stok",
      dataIndex: "selisih",
      key: "selisih",
      render: (s: number, record: StockOpnameItem) => {
        const isMinus = s < 0;
        return (
          <span
            className={`text-xs font-black px-2 py-0.5 rounded-md ${isMinus ? "bg-red-50 text-red-600" : "bg-emerald-50 text-emerald-600"}`}
          >
            {s > 0 ? `+${s}` : s} {record.satuan}
          </span>
        );
      },
    },
    {
      title: "Keterangan",
      dataIndex: "keterangan",
      key: "keterangan",
      render: (k: string) => (
        <span className="text-xs text-[#64748B] italic">{k}</span>
      ),
    },
    {
      title: "Status Review",
      dataIndex: "status",
      key: "status",
      render: (st: StockOpnameItem["status"]) => (
        <Tag
          color={st === "Disetujui" ? "success" : "warning"}
          className="rounded-full font-bold"
        >
          {st}
        </Tag>
      ),
    },
    {
      title: "Aksi Approval",
      key: "aksi",
      render: (_: any, record: StockOpnameItem) => (
        <div className="flex items-center gap-1.5">
          {record.status === "Pending Review" ? (
            <>
              <button
                onClick={() => {
                  setLocalOpnames((prev) =>
                    prev.map((o) => (o.id === record.id ? { ...o, status: "Disetujui" } : o))
                  );
                  toast.success(`Audit opname ${record.namaBarang} disetujui Store Manager.`);
                }}
                className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold text-xs rounded-lg flex items-center gap-1 transition cursor-pointer"
                title="Setujui Selisih Opname"
              >
                <Check className="w-3.5 h-3.5" /> Setujui
              </button>
              <button
                onClick={() => {
                  setLocalOpnames((prev) =>
                    prev.map((o) => (o.id === record.id ? { ...o, status: "Disetujui" } : o))
                  );
                  toast.info(`Audit opname ${record.namaBarang} ditandai butuh cek ulang.`);
                }}
                className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-xs rounded-lg flex items-center gap-1 transition cursor-pointer"
                title="Re-audit"
              >
                Ulang
              </button>
            </>
          ) : (
            <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
              <Check className="w-3.5 h-3.5" /> Disetujui
            </span>
          )}
        </div>
      ),
    },
  ];

  // Waste Columns
  const wasteColumns = [
    {
      title: "Barang & Tanggal",
      dataIndex: "namaBarang",
      key: "namaBarang",
      render: (nama: string, record: WasteItem) => (
        <div>
          <div className="font-bold text-xs text-[#1E293B]">{nama}</div>
          <div className="text-[10px] text-[#94A3B8]">{record.tanggal}</div>
        </div>
      ),
    },
    {
      title: "Jumlah Terbuang",
      key: "jumlah",
      render: (_: any, record: WasteItem) => (
        <span className="text-xs font-bold text-[#DC2626]">
          {record.jumlah} {record.satuan}
        </span>
      ),
    },
    {
      title: "Alasan Waste",
      dataIndex: "alasan",
      key: "alasan",
      render: (alasan: string) => (
        <Tag color="volcano" className="rounded-full font-medium text-[11px]">
          {alasan}
        </Tag>
      ),
    },
    {
      title: "Estimasi Kerugian",
      dataIndex: "kerugianRp",
      key: "kerugianRp",
      render: (val: number) => (
        <span className="text-xs font-extrabold text-[#1E293B]">
          Rp {val.toLocaleString("id-ID")}
        </span>
      ),
    },
    {
      title: "Petugas Input",
      dataIndex: "petugas",
      key: "petugas",
      render: (p: string) => (
        <span className="text-xs text-[#64748B]">{p}</span>
      ),
    },
  ];

  return (
    <div className="space-y-6 pb-12 mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-[#E9EDF3] shadow-sm">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-[#E8F5E9] text-[#2E7D32] rounded-xl">
            <Boxes className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-[#1E293B]">
              Manajemen Persediaan Barang
            </h1>
            <p className="text-xs text-[#64748B]">
              Kelola transfer barang antar gudang, stock opname selisih, dan
              catat barang terbuang (waste)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Dropdown menu={{ items: exportMenuItems }} placement="bottomRight">
            <Button
              icon={<Download className="w-4 h-4 text-[#337DBC]" />}
              className="rounded-xl font-bold text-[#337DBC] border-[#E9EDF3]"
            >
              Export
            </Button>
          </Dropdown>

          {activeTab === "transfer" && (
            <Button
              type="primary"
              icon={<Plus className="w-4 h-4" />}
              style={{ backgroundColor: "#337DBC", borderColor: "#337DBC" }}
              className="rounded-xl font-bold"
              onClick={() => setIsTransferModalOpen(true)}
            >
              Transfer Barang
            </Button>
          )}

          {activeTab === "opname" && (
            <Button
              type="primary"
              icon={<Plus className="w-4 h-4" />}
              style={{ backgroundColor: "#84C163", borderColor: "#84C163" }}
              className="rounded-xl font-bold"
              onClick={() => setIsOpnameModalOpen(true)}
            >
              Input Stock Opname
            </Button>
          )}

          {activeTab === "waste" && (
            <Button
              type="primary"
              danger
              icon={<Plus className="w-4 h-4" />}
              className="rounded-xl font-bold"
              onClick={() => setIsWasteModalOpen(true)}
            >
              Catat Waste / Rusak
            </Button>
          )}
        </div>
      </div>

      {/* Main Tabs Container */}
      <div className="bg-white p-5 rounded-2xl border border-[#E9EDF3] shadow-sm space-y-4">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 pb-3">
          <button
            onClick={() => setActiveTab("transfer")}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition ${
              activeTab === "transfer"
                ? "bg-[#337DBC] text-white shadow-sm"
                : "bg-slate-100 text-[#64748B] hover:bg-slate-200"
            }`}
          >
            <ArrowLeftRight className="w-4 h-4" /> Transfer Persediaan (
            {transfers.length})
          </button>

          <button
            onClick={() => setActiveTab("opname")}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition ${
              activeTab === "opname"
                ? "bg-[#84C163] text-white shadow-sm"
                : "bg-slate-100 text-[#64748B] hover:bg-slate-200"
            }`}
          >
            <ClipboardCheck className="w-4 h-4" /> Stock Opname (
            {opnames.length})
          </button>

          <button
            onClick={() => setActiveTab("waste")}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition ${
              activeTab === "waste"
                ? "bg-[#DC2626] text-white shadow-sm"
                : "bg-slate-100 text-[#64748B] hover:bg-slate-200"
            }`}
          >
            <Trash2 className="w-4 h-4" /> Waste & Barang Rusak ({wastes.length}
            )
          </button>
        </div>

        {/* Filter Input */}
        <div className="max-w-md">
          <Input
            prefix={<Search className="w-4 h-4 text-[#94A3B8]" />}
            placeholder="Cari kata kunci data persediaan..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-xl border-[#E9EDF3]"
            allowClear
          />
        </div>

        {/* Tables based on tab */}
        {activeTab === "transfer" && (
          <Table
            dataSource={transfers}
            columns={transferColumns}
            rowKey="id"
            pagination={{ pageSize: 8 }}
            scroll={{ x: 650 }}
          />
        )}
        {activeTab === "opname" && (
          <Table
            dataSource={opnames}
            columns={opnameColumns}
            rowKey="id"
            pagination={{ pageSize: 8 }}
            scroll={{ x: 650 }}
          />
        )}
        {activeTab === "waste" && (
          <Table
            dataSource={wastes}
            columns={wasteColumns}
            rowKey="id"
            pagination={{ pageSize: 8 }}
            scroll={{ x: 650 }}
          />
        )}
      </div>

      {/* MODAL TRANSFER BARANG */}
      <Modal
        title={
          <div className="flex items-center gap-2">
            <ArrowLeftRight className="w-4 h-4 text-[#337DBC]" /> Transfer
            Persediaan Antar Gudang
          </div>
        }
        open={isTransferModalOpen}
        onCancel={() => setIsTransferModalOpen(false)}
        footer={null}
        destroyOnClose
      >
        <Form
          form={transferForm}
          layout="vertical"
          onFinish={handleAddTransfer}
          className="mt-4"
        >
          <Form.Item
            name="gudangAsal"
            label="Gudang / Outlet Asal"
            rules={[{ required: true, message: "Wajib diisi" }]}
          >
            <Select placeholder="Pilih gudang asal">
              <Select.Option value="Gudang Utama (Central)">
                Gudang Utama (Central)
              </Select.Option>
              <Select.Option value="Outlet Sudirman (Flagship)">
                Outlet Sudirman (Flagship)
              </Select.Option>
            </Select>
          </Form.Item>
          <Form.Item
            name="gudangTujuan"
            label="Gudang / Outlet Tujuan"
            rules={[{ required: true, message: "Wajib diisi" }]}
          >
            <Select placeholder="Pilih gudang tujuan">
              <Select.Option value="Outlet Sudirman (Flagship)">
                Outlet Sudirman (Flagship)
              </Select.Option>
              <Select.Option value="Outlet BSD Tangerang">
                Outlet BSD Tangerang
              </Select.Option>
              <Select.Option value="Outlet Bandung Juanda">
                Outlet Bandung Juanda
              </Select.Option>
            </Select>
          </Form.Item>
          <Form.Item
            name="namaBarang"
            label="Nama Barang / Bahan"
            rules={[{ required: true, message: "Wajib diisi" }]}
          >
            <Input placeholder="Contoh: Biji Kopi Arabika Gayo" />
          </Form.Item>
          <div className="grid grid-cols-2 gap-3">
            <Form.Item
              name="jumlah"
              label="Jumlah Transfer"
              rules={[{ required: true, message: "Wajib diisi" }]}
            >
              <InputNumber min={1} className="w-full" placeholder="10" />
            </Form.Item>
            <Form.Item
              name="satuan"
              label="Satuan"
              rules={[{ required: true, message: "Wajib diisi" }]}
            >
              <Select placeholder="Pilih satuan">
                <Select.Option value="kg">kg</Select.Option>
                <Select.Option value="pcs">pcs</Select.Option>
                <Select.Option value="karton">karton</Select.Option>
                <Select.Option value="botol">botol</Select.Option>
              </Select>
            </Form.Item>
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <Button onClick={() => setIsTransferModalOpen(false)}>Batal</Button>
            <Button
              type="primary"
              htmlType="submit"
              style={{ backgroundColor: "#337DBC", borderColor: "#337DBC" }}
            >
              Kirim Transfer
            </Button>
          </div>
        </Form>
      </Modal>

      {/* MODAL STOCK OPNAME */}
      <Modal
        title={
          <div className="flex items-center gap-2">
            <ClipboardCheck className="w-4 h-4 text-[#84C163]" /> Input Result
            Stock Opname
          </div>
        }
        open={isOpnameModalOpen}
        onCancel={() => setIsOpnameModalOpen(false)}
        footer={null}
        destroyOnClose
      >
        <Form
          form={opnameForm}
          layout="vertical"
          onFinish={handleAddOpname}
          className="mt-4"
        >
          <div className="grid grid-cols-2 gap-3">
            <Form.Item
              name="kodeBarang"
              label="Kode SKU"
              rules={[{ required: true }]}
            >
              <Input placeholder="BHN-001" />
            </Form.Item>
            <Form.Item
              name="namaBarang"
              label="Nama Barang"
              rules={[{ required: true }]}
            >
              <Input placeholder="Susu UHT 1L" />
            </Form.Item>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <Form.Item
              name="stokSistem"
              label="Stok Sistem"
              rules={[{ required: true }]}
            >
              <InputNumber min={0} className="w-full" />
            </Form.Item>
            <Form.Item
              name="stokFisik"
              label="Stok Fisik Opname"
              rules={[{ required: true }]}
            >
              <InputNumber min={0} className="w-full" />
            </Form.Item>
            <Form.Item
              name="satuan"
              label="Satuan"
              rules={[{ required: true }]}
            >
              <Input placeholder="karton" />
            </Form.Item>
          </div>
          <Form.Item name="keterangan" label="Keterangan / Alasan Selisih">
            <Input.TextArea
              placeholder="Alasan jika ada selisih stok fisik vs sistem..."
              rows={2}
            />
          </Form.Item>
          <div className="flex justify-end gap-2 mt-4">
            <Button onClick={() => setIsOpnameModalOpen(false)}>Batal</Button>
            <Button
              type="primary"
              htmlType="submit"
              style={{ backgroundColor: "#84C163", borderColor: "#84C163" }}
            >
              Simpan Opname
            </Button>
          </div>
        </Form>
      </Modal>

      {/* MODAL CATAT WASTE */}
      <Modal
        title={
          <div className="flex items-center gap-2">
            <Trash2 className="w-4 h-4 text-[#DC2626]" /> Catat Barang Terbuang
            / Waste
          </div>
        }
        open={isWasteModalOpen}
        onCancel={() => setIsWasteModalOpen(false)}
        footer={null}
        destroyOnClose
      >
        <Form
          form={wasteForm}
          layout="vertical"
          onFinish={handleAddWaste}
          className="mt-4"
        >
          <Form.Item
            name="namaBarang"
            label="Nama Barang"
            rules={[{ required: true }]}
          >
            <Input placeholder="Contoh: Croissant Ready-to-Bake" />
          </Form.Item>
          <div className="grid grid-cols-2 gap-3">
            <Form.Item
              name="jumlah"
              label="Jumlah"
              rules={[{ required: true }]}
            >
              <InputNumber min={1} className="w-full" />
            </Form.Item>
            <Form.Item
              name="satuan"
              label="Satuan"
              rules={[{ required: true }]}
            >
              <Input placeholder="pcs / kg" />
            </Form.Item>
          </div>
          <Form.Item
            name="alasan"
            label="Alasan Waste"
            rules={[{ required: true }]}
          >
            <Select placeholder="Pilih alasan">
              <Select.Option value="Kadaluwarsa">Kadaluwarsa</Select.Option>
              <Select.Option value="Rusak / Pecah">Rusak / Pecah</Select.Option>
              <Select.Option value="Hasil Trial/Gagal">
                Hasil Trial / Gagal Produksi
              </Select.Option>
              <Select.Option value="Hilang">Hilang</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item
            name="kerugianRp"
            label="Estimasi Kerugian (Rp)"
            rules={[{ required: true }]}
          >
            <InputNumber
              min={0}
              className="w-full"
              formatter={(val) =>
                `Rp ${val}`.replace(/\B(?=(\d{3})+(?!\d))/g, ".")
              }
            />
          </Form.Item>
          <div className="flex justify-end gap-2 mt-4">
            <Button onClick={() => setIsWasteModalOpen(false)}>Batal</Button>
            <Button type="primary" danger htmlType="submit">
              Simpan Records Waste
            </Button>
          </div>
        </Form>
      </Modal>
    </div>
  );
};

const ManajemenPersediaanPage: React.FC = () => (
  <DashboardLayout>
    <ManajemenPersediaanContent />
  </DashboardLayout>
);

export default ManajemenPersediaanPage;
