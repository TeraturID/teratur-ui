import React, { useState } from "react";
import {
  TrendingUp,
  Receipt,
  CreditCard,
  Download,
  Search,
  ArrowUpRight,
  DollarSign,
  ShoppingBag,
  Clock,
  Printer,
  Eye,
  CheckCircle2,
  FileSpreadsheet,
  FileText,
  UserCheck,
  Store,
} from "lucide-react";
import {
  Table,
  Input,
  Select,
  DatePicker,
  Button,
  Card,
  Modal,
  Dropdown,
} from "antd";
import type { MenuProps } from "antd";
import DashboardLayout from "../../layouts/dashboard/default";
import { useSales } from "../../hooks/useSales";
import { ExportReportModal } from "../../components/shared/ExportReportModal";

// ===================== TYPES =====================
interface TransactionDetailItem {
  namaItem: string;
  hargaSatuan: number;
  jumlah: number;
  totalHarga: number;
}

interface TransactionRecord {
  id: string;
  noNota: string;
  waktu: string;
  kasir: string;
  tipePesanan: "Dine In" | "Takeaway" | "Delivery / Online";
  metodePembayaran: "QRIS" | "Tunai" | "Kartu Debit" | "Transfer Bank";
  subtotal: number;
  diskon: number;
  pajak: number;
  totalBayar: number;
  statusPembayaran: "Lunas" | "Pending" | "Dibatalkan";
  items: TransactionDetailItem[];
}

// ===================== MOCK DATA =====================
const initialTransactions: TransactionRecord[] = [
  {
    id: "TX-1001",
    noNota: "INV/20260802/001",
    waktu: "02 Agu 2026, 14:25 WIB",
    kasir: "Budi Santoso",
    tipePesanan: "Dine In",
    metodePembayaran: "QRIS",
    subtotal: 115000,
    diskon: 10000,
    pajak: 10500,
    totalBayar: 115500,
    statusPembayaran: "Lunas",
    items: [
      {
        namaItem: "Es Kopi Susu Teratur",
        hargaSatuan: 22000,
        jumlah: 3,
        totalHarga: 66000,
      },
      {
        namaItem: "Croissant Almond",
        hargaSatuan: 28000,
        jumlah: 1,
        totalHarga: 28000,
      },
      {
        namaItem: "Matcha Latte Ice",
        hargaSatuan: 25000,
        jumlah: 1,
        totalHarga: 25000,
      },
    ],
  },
  {
    id: "TX-1002",
    noNota: "INV/20260802/002",
    waktu: "02 Agu 2026, 13:50 WIB",
    kasir: "Siti Rahma",
    tipePesanan: "Takeaway",
    metodePembayaran: "Tunai",
    subtotal: 75000,
    diskon: 0,
    pajak: 7500,
    totalBayar: 82500,
    statusPembayaran: "Lunas",
    items: [
      {
        namaItem: "Americano Ice",
        hargaSatuan: 20000,
        jumlah: 2,
        totalHarga: 40000,
      },
      {
        namaItem: "Roti Bakar Coklat Keju",
        hargaSatuan: 35000,
        jumlah: 1,
        totalHarga: 35000,
      },
    ],
  },
  {
    id: "TX-1003",
    noNota: "INV/20260802/003",
    waktu: "02 Agu 2026, 13:10 WIB",
    kasir: "Budi Santoso",
    tipePesanan: "Delivery / Online",
    metodePembayaran: "Transfer Bank",
    subtotal: 210000,
    diskon: 20000,
    pajak: 19000,
    totalBayar: 209000,
    statusPembayaran: "Lunas",
    items: [
      {
        namaItem: "Caramel Macchiato",
        hargaSatuan: 32000,
        jumlah: 4,
        totalHarga: 128000,
      },
      {
        namaItem: "Waffle Ice Cream",
        hargaSatuan: 41000,
        jumlah: 2,
        totalHarga: 82000,
      },
    ],
  },
  {
    id: "TX-1004",
    noNota: "INV/20260802/004",
    waktu: "02 Agu 2026, 12:30 WIB",
    kasir: "Siti Rahma",
    tipePesanan: "Dine In",
    metodePembayaran: "Kartu Debit",
    subtotal: 55000,
    diskon: 0,
    pajak: 5500,
    totalBayar: 60500,
    statusPembayaran: "Lunas",
    items: [
      {
        namaItem: "Vanilla Latte Hot",
        hargaSatuan: 28000,
        jumlah: 1,
        totalHarga: 28000,
      },
      {
        namaItem: "French Fries Large",
        hargaSatuan: 27000,
        jumlah: 1,
        totalHarga: 27000,
      },
    ],
  },
  {
    id: "TX-1005",
    noNota: "INV/20260802/005",
    waktu: "02 Agu 2026, 11:15 WIB",
    kasir: "Budi Santoso",
    tipePesanan: "Takeaway",
    metodePembayaran: "QRIS",
    subtotal: 44000,
    diskon: 4000,
    pajak: 4000,
    totalBayar: 44000,
    statusPembayaran: "Lunas",
    items: [
      {
        namaItem: "Es Kopi Susu Teratur",
        hargaSatuan: 22000,
        jumlah: 2,
        totalHarga: 44000,
      },
    ],
  },
];

const LaporanTransaksiContent: React.FC = () => {
  const [search, setSearch] = useState("");
  const [selectedMetode, setSelectedMetode] = useState<string>("All");
  const [selectedTipe, setSelectedTipe] = useState<string>("All");
  const [selectedTxDetail, setSelectedTxDetail] =
    useState<TransactionRecord | null>(null);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState<"xlsx" | "csv" | "pdf">("xlsx");

  // Koneksi BE via useSales
  const { sales } = useSales({
    search: search || undefined,
  });

  const transactions: TransactionRecord[] =
    sales && sales.length > 0
      ? sales.map((s) => {
          const payMethodMap: Record<string, TransactionRecord["metodePembayaran"]> = {
            cash: "Tunai",
            qris: "QRIS",
            debit: "Kartu Debit",
            bank_transfer: "Transfer Bank",
          };
          const orderTypeMap: Record<string, TransactionRecord["tipePesanan"]> = {
            dine_in: "Dine In",
            takeaway: "Takeaway",
            delivery: "Delivery / Online",
          };
          const statusMap: Record<string, TransactionRecord["statusPembayaran"]> = {
            paid: "Lunas",
            pending: "Pending",
            cancelled: "Dibatalkan",
          };

          return {
            id: s.id,
            noNota: s.noNota,
            waktu:
              s.soldAtDisplay ||
              (s.soldAt
                ? new Date(s.soldAt).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  }) + " WIB"
                : "Hari ini"),
            kasir: s.cashier?.name || "Kasir Utama",
            tipePesanan: orderTypeMap[s.orderType] || "Dine In",
            metodePembayaran: payMethodMap[s.paymentMethod] || "QRIS",
            subtotal: Number(s.subtotalIdr) || 0,
            diskon: Number(s.discountIdr) || 0,
            pajak: Number(s.taxIdr) || 0,
            totalBayar: Number(s.totalIdr) || 0,
            statusPembayaran: statusMap[s.status] || "Lunas",
            items: (s.items || []).map((it) => ({
              namaItem: it.name,
              hargaSatuan: Number(it.unitPriceIdr) || 0,
              jumlah: Number(it.qty) || 1,
              totalHarga: Number(it.lineTotalIdr) || (Number(it.unitPriceIdr) * Number(it.qty)) || 0,
            })),
          };
        })
      : initialTransactions;

  // Summaries
  const totalOmset = transactions.reduce(
    (acc, curr) => acc + curr.totalBayar,
    0,
  );
  const totalTransaksi = transactions.length;
  const rataRataOmset =
    totalTransaksi > 0 ? Math.round(totalOmset / totalTransaksi) : 0;
  const totalDiskon = transactions.reduce((acc, curr) => acc + curr.diskon, 0);

  // Filtered
  const filteredData = transactions.filter((tx) => {
    const matchSearch =
      tx.noNota.toLowerCase().includes(search.toLowerCase()) ||
      tx.kasir.toLowerCase().includes(search.toLowerCase()) ||
      tx.items.some((item) =>
        item.namaItem.toLowerCase().includes(search.toLowerCase()),
      );
    const matchMetode =
      selectedMetode === "All" || tx.metodePembayaran === selectedMetode;
    const matchTipe = selectedTipe === "All" || tx.tipePesanan === selectedTipe;
    return matchSearch && matchMetode && matchTipe;
  });

  const exportMenuItems: MenuProps["items"] = [
    {
      key: "excel",
      icon: <FileSpreadsheet className="w-4 h-4 text-[#2E7D32]" />,
      label: "Export Laporan Excel (.xlsx)",
      onClick: () => {
        setExportFormat("xlsx");
        setIsExportModalOpen(true);
      },
    },
    {
      key: "pdf",
      icon: <FileText className="w-4 h-4 text-[#DC2626]" />,
      label: "Export Laporan PDF (.pdf)",
      onClick: () => {
        setExportFormat("pdf");
        setIsExportModalOpen(true);
      },
    },
  ];

  const columns = [
    {
      title: "No. Struk / Nota",
      dataIndex: "noNota",
      key: "noNota",
      render: (noNota: string, record: TransactionRecord) => (
        <div>
          <div className="font-mono font-bold text-xs text-[#337DBC]">
            {noNota}
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-[#94A3B8] mt-0.5">
            <Clock className="w-3 h-3 text-[#94A3B8]" /> {record.waktu}
          </div>
        </div>
      ),
    },
    {
      title: "Kasir & Outlet",
      dataIndex: "kasir",
      key: "kasir",
      render: (kasir: string, record: TransactionRecord) => (
        <div className="text-xs">
          <div className="font-semibold text-[#1E293B] flex items-center gap-1">
            <UserCheck className="w-3.5 h-3.5 text-[#84C163]" /> {kasir}
          </div>
          <div className="text-[11px] text-[#94A3B8] flex items-center gap-1 mt-0.5">
            <Store className="w-3 h-3 text-[#337DBC]" /> {record.tipePesanan}
          </div>
        </div>
      ),
    },
    {
      title: "Metode Pembayaran",
      dataIndex: "metodePembayaran",
      key: "metodePembayaran",
      render: (metode: TransactionRecord["metodePembayaran"]) => {
        const colorMap = {
          QRIS: "bg-teal-50 text-teal-700 border-teal-200",
          Tunai: "bg-emerald-50 text-emerald-700 border-emerald-200",
          "Kartu Debit": "bg-blue-50 text-blue-700 border-blue-200",
          "Transfer Bank": "bg-purple-50 text-purple-700 border-purple-200",
        };
        return (
          <span
            className={`text-xs font-bold px-2.5 py-1 rounded-full border ${colorMap[metode]}`}
          >
            {metode}
          </span>
        );
      },
    },
    {
      title: "Item Penjualan",
      key: "items",
      render: (_: any, record: TransactionRecord) => (
        <div className="text-xs space-y-0.5">
          <div className="font-medium text-[#334155]">
            {record.items[0]?.namaItem}{" "}
            {record.items.length > 1 && (
              <span className="text-[#337DBC] font-bold">
                +{record.items.length - 1} item lagi
              </span>
            )}
          </div>
          <div className="text-[10px] text-[#94A3B8]">
            Total {record.items.reduce((sum, i) => sum + i.jumlah, 0)} porsi/pcs
          </div>
        </div>
      ),
    },
    {
      title: "Total Transaksi",
      dataIndex: "totalBayar",
      key: "totalBayar",
      sorter: (a: TransactionRecord, b: TransactionRecord) =>
        a.totalBayar - b.totalBayar,
      render: (val: number, record: TransactionRecord) => (
        <div>
          <div className="font-extrabold text-sm text-[#1E293B]">
            Rp {val.toLocaleString("id-ID")}
          </div>
          {record.diskon > 0 && (
            <div className="text-[10px] text-[#DC2626]">
              Hemat diskon: Rp {record.diskon.toLocaleString("id-ID")}
            </div>
          )}
        </div>
      ),
    },
    {
      title: "Aksi",
      key: "aksi",
      render: (_: any, record: TransactionRecord) => (
        <button
          onClick={() => setSelectedTxDetail(record)}
          className="flex items-center gap-1 text-xs font-bold text-[#337DBC] hover:bg-[#EFF6FF] px-2.5 py-1.5 rounded-lg transition"
        >
          <Eye className="w-3.5 h-3.5" /> Struk
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6 mx-auto">
      {/* Header Page */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-[#E9EDF3] shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-[#EFF6FF] text-[#337DBC] rounded-xl">
              <Receipt className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-[#1E293B]">
                Laporan Transaksi Penjualan
              </h1>
              <p className="text-xs text-[#64748B]">
                Analisis detail pendapatan harian, metode pembayaran, kasir, dan
                riwayat struk penjualan
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <DatePicker.RangePicker
            className="rounded-xl border-[#E9EDF3]"
            placeholder={["Tgl Mulai", "Tgl Akhir"]}
          />
          <Dropdown menu={{ items: exportMenuItems }} placement="bottomRight">
            <Button
              icon={<Download className="w-4 h-4 text-[#337DBC]" />}
              className="rounded-xl font-bold border-[#E9EDF3] text-[#337DBC] hover:bg-[#EFF6FF]"
            >
              Export
            </Button>
          </Dropdown>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Omset Penjualan */}
        <Card className="rounded-2xl border-[#E9EDF3] shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">
              Total Omset Penjualan
            </span>
            <div className="p-2 bg-[#E8F5E9] text-[#2E7D32] rounded-lg">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-[#1E293B]">
            Rp {totalOmset.toLocaleString("id-ID")}
          </div>
          <p className="text-xs text-[#2E7D32] font-semibold mt-1 flex items-center gap-1">
            <ArrowUpRight className="w-3.5 h-3.5" /> +14.2% dibanding periode
            sebelumnya
          </p>
        </Card>

        {/* Jumlah Transaksi Sukses */}
        <Card className="rounded-2xl border-[#E9EDF3] shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">
              Total Transaksi
            </span>
            <div className="p-2 bg-[#EFF6FF] text-[#337DBC] rounded-lg">
              <ShoppingBag className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-[#337DBC]">
            {totalTransaksi}{" "}
            <span className="text-sm font-normal text-[#64748B]">Struk</span>
          </div>
          <p className="text-xs text-[#84C163] font-semibold mt-1 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> 100% Berhasil & Lunas
          </p>
        </Card>

        {/* Rata-Rata Nilai Struk (AOV) */}
        <Card className="rounded-2xl border-[#E9EDF3] shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">
              Rata-Rata per Struk
            </span>
            <div className="p-2 bg-[#FFF7ED] text-[#EA580C] rounded-lg">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-[#1E293B]">
            Rp {rataRataOmset.toLocaleString("id-ID")}
          </div>
          <p className="text-xs text-[#64748B] font-medium mt-1">
            Nilai rata-rata pembelian per konsumen
          </p>
        </Card>

        {/* Total Diskon Diberikan */}
        <Card className="rounded-2xl border-[#E9EDF3] shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">
              Total Diskon / Promo
            </span>
            <div className="p-2 bg-[#FFF5F5] text-[#DC2626] rounded-lg">
              <CreditCard className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-[#DC2626]">
            Rp {totalDiskon.toLocaleString("id-ID")}
          </div>
          <p className="text-xs text-[#64748B] font-medium mt-1">
            Potongan harga & voucher promo yang terpakai
          </p>
        </Card>
      </div>

      {/* Main Table Container */}
      <div className="bg-white p-5 rounded-2xl border border-[#E9EDF3] shadow-sm space-y-4">
        {/* Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Input
            prefix={<Search className="w-4 h-4 text-[#94A3B8]" />}
            placeholder="Cari no nota, kasir, atau menu..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-xl border-[#E9EDF3]"
            allowClear
          />

          <Select
            value={selectedMetode}
            onChange={(val) => setSelectedMetode(val)}
            className="w-full rounded-xl"
            options={[
              { value: "All", label: "Semua Pembayaran" },
              { value: "QRIS", label: "📱 QRIS" },
              { value: "Tunai", label: "💵 Tunai" },
              { value: "Kartu Debit", label: "💳 Kartu Debit" },
              { value: "Transfer Bank", label: "🏦 Transfer Bank" },
            ]}
          />

          <Select
            value={selectedTipe}
            onChange={(val) => setSelectedTipe(val)}
            className="w-full rounded-xl"
            options={[
              { value: "All", label: "Semua Tipe Pesanan" },
              { value: "Dine In", label: "🍽️ Dine In (Makan di Tempat)" },
              { value: "Takeaway", label: "🛍️ Takeaway (Bawa Pulang)" },
              { value: "Delivery / Online", label: "🛵 Delivery / Online" },
            ]}
          />
        </div>

        {/* Table */}
        <Table
          dataSource={filteredData}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 10, showSizeChanger: true }}
          className="border border-[#E9EDF3] rounded-xl overflow-hidden"
          scroll={{ x: 750 }}
        />
      </div>

      {/* MODAL STRUK DETAIL */}
      <Modal
        title={
          <div className="flex items-center gap-2">
            <Receipt className="w-4 h-4 text-[#337DBC]" /> Detail Struk
            Penjualan
          </div>
        }
        open={!!selectedTxDetail}
        onCancel={() => setSelectedTxDetail(null)}
        footer={
          <div className="flex justify-end gap-2">
            <Button onClick={() => setSelectedTxDetail(null)}>Tutup</Button>
            <Button
              type="primary"
              icon={<Printer className="w-4 h-4" />}
              style={{ backgroundColor: "#337DBC", borderColor: "#337DBC" }}
            >
              Cetak Struk
            </Button>
          </div>
        }
        destroyOnClose
        width={480}
      >
        {selectedTxDetail && (
          <div className="mt-4 space-y-4 text-xs">
            {/* Header Struk */}
            <div className="text-center pb-3 border-b border-dashed border-slate-300">
              <h3 className="font-extrabold text-base text-[#1E293B]">
                KOPI TERATUR FLAGSHIP
              </h3>
              <p className="text-[#64748B]">
                Jl. Sudirman No. 45, Jakarta Pusat
              </p>
              <p className="text-[#94A3B8] font-mono mt-1">
                {selectedTxDetail.noNota}
              </p>
            </div>

            {/* Info Waktu & Kasir */}
            <div className="grid grid-cols-2 gap-2 text-[#64748B] bg-slate-50 p-2.5 rounded-xl border border-slate-200">
              <div>
                <span>Waktu:</span>{" "}
                <span className="font-semibold text-[#1E293B] block">
                  {selectedTxDetail.waktu}
                </span>
              </div>
              <div>
                <span>Kasir:</span>{" "}
                <span className="font-semibold text-[#1E293B] block">
                  {selectedTxDetail.kasir}
                </span>
              </div>
              <div>
                <span>Layanan:</span>{" "}
                <span className="font-semibold text-[#1E293B] block">
                  {selectedTxDetail.tipePesanan}
                </span>
              </div>
              <div>
                <span>Bayar:</span>{" "}
                <span className="font-semibold text-[#337DBC] block">
                  {selectedTxDetail.metodePembayaran}
                </span>
              </div>
            </div>

            {/* List Items */}
            <div className="space-y-2 py-2">
              <div className="font-bold text-[#1E293B] border-b pb-1">
                Daftar Menu:
              </div>
              {selectedTxDetail.items.map((item, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center text-xs"
                >
                  <div>
                    <div className="font-medium text-[#1E293B]">
                      {item.namaItem}
                    </div>
                    <div className="text-[10px] text-[#94A3B8]">
                      {item.jumlah} x Rp{" "}
                      {item.hargaSatuan.toLocaleString("id-ID")}
                    </div>
                  </div>
                  <div className="font-semibold text-[#1E293B]">
                    Rp {item.totalHarga.toLocaleString("id-ID")}
                  </div>
                </div>
              ))}
            </div>

            {/* Kalkulasi Rincian Pembayaran */}
            <div className="border-t border-dashed border-slate-300 pt-3 space-y-1.5">
              <div className="flex justify-between text-[#64748B]">
                <span>Subtotal</span>
                <span>
                  Rp {selectedTxDetail.subtotal.toLocaleString("id-ID")}
                </span>
              </div>
              {selectedTxDetail.diskon > 0 && (
                <div className="flex justify-between text-[#DC2626]">
                  <span>Diskon / Promo</span>
                  <span>
                    -Rp {selectedTxDetail.diskon.toLocaleString("id-ID")}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-[#64748B]">
                <span>Pajak (PB1 10%)</span>
                <span>Rp {selectedTxDetail.pajak.toLocaleString("id-ID")}</span>
              </div>
              <div className="flex justify-between text-[#1E293B] font-extrabold text-sm pt-2 border-t border-slate-200">
                <span>TOTAL BAYAR</span>
                <span className="text-[#2E7D32]">
                  Rp {selectedTxDetail.totalBayar.toLocaleString("id-ID")}
                </span>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Modal Ekspor Laporan */}
      <ExportReportModal
        open={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        reportTitle="Laporan Transaksi Penjualan Kasir"
        defaultFormat={exportFormat}
        totalRows={filteredData.length}
      />
    </div>
  );
};

const LaporanTransaksiPage: React.FC = () => (
  <DashboardLayout>
    <LaporanTransaksiContent />
  </DashboardLayout>
);

export default LaporanTransaksiPage;
