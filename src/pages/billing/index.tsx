import React, { useState } from "react";
import {
  CreditCard,
  Zap,
  CheckCircle2,
  Download,
  Sparkles,
  QrCode,
} from "lucide-react";
import { Modal, Tag, Button, Radio, message } from "antd";
import DashboardLayout from "../../layouts/dashboard/default";
import { useBilling } from "../../hooks/useBilling";

interface InvoiceRecord {
  id: string;
  invoiceNo: string;
  date: string;
  planName: string;
  amount: number;
  paymentMethod: string;
  status: "Lunas" | "Pending" | "Gagal";
}

const DEFAULT_INVOICES: InvoiceRecord[] = [
  {
    id: "INV-01",
    invoiceNo: "INV/20260801/PRO/0091",
    date: "01 Agu 2026",
    planName: "Paket Bisnis Pro (Bulanan)",
    amount: 349000,
    paymentMethod: "BCA Virtual Account",
    status: "Lunas",
  },
  {
    id: "INV-02",
    invoiceNo: "INV/20260701/PRO/0042",
    date: "01 Jul 2026",
    planName: "Paket Bisnis Pro (Bulanan)",
    amount: 349000,
    paymentMethod: "QRIS Dinamis",
    status: "Lunas",
  },
  {
    id: "INV-03",
    invoiceNo: "INV/20260601/PRO/0011",
    date: "01 Jun 2026",
    planName: "Paket Bisnis Pro (Bulanan)",
    amount: 349000,
    paymentMethod: "BCA Virtual Account",
    status: "Lunas",
  },
];

const BillingPage: React.FC = () => {
  const [invoices] = useState<InvoiceRecord[]>(DEFAULT_INVOICES);
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annually">("monthly");
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  const [selectedPlanToUpgrade, setSelectedPlanToUpgrade] = useState<string>("Enterprise");
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>("bca_va");

  // BE hook
  const { subscription: _subscription } = useBilling();

  const handleProcessUpgrade = () => {
    message.success(`Instruksi pembayaran upgrade ke ${selectedPlanToUpgrade} telah dibuat!`);
    setIsUpgradeModalOpen(false);
  };

  const handleDownloadInvoice = (invoiceNo: string) => {
    message.success(`Faktur tagihan ${invoiceNo} berhasil diunduh.`);
  };

  const rupiah = (val: number) => "Rp " + val.toLocaleString("id-ID");

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gradient-to-r from-[#337DBC]/10 via-[#84C163]/10 to-amber-500/10 p-5 rounded-2xl border border-[#E9EDF3]">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-[#1E293B] flex items-center gap-2">
              <CreditCard className="w-6 h-6 text-[#337DBC]" />
              Langganan & Tagihan Usaha
            </h1>
            <p className="text-sm text-[#64748B]">
              Kelola paket bisnis Teratur ID, kapasitas outlet aktif, kuota AI OCR struk, dan riwayat faktur pembayaran.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500">Periode Tagihan:</span>
            <div className="bg-white p-1 rounded-xl border border-slate-200 flex items-center gap-1 text-xs font-bold">
              <button
                onClick={() => setBillingCycle("monthly")}
                className={`px-3 py-1.5 rounded-lg transition ${
                  billingCycle === "monthly" ? "bg-[#337DBC] text-white" : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                Bulanan
              </button>
              <button
                onClick={() => setBillingCycle("annually")}
                className={`px-3 py-1.5 rounded-lg transition flex items-center gap-1 ${
                  billingCycle === "annually" ? "bg-[#84C163] text-white" : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                Tahunan <span className="text-[10px] bg-white/20 px-1 rounded">Hemat 20%</span>
              </button>
            </div>
          </div>
        </div>

        {/* Current Active Plan Card */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-black bg-emerald-50 text-emerald-700 border border-emerald-200">
                  PAKET AKTIF SAAT INI
                </span>
                <span className="text-xs text-slate-400">• Masa aktif s.d 31 Desember 2026</span>
              </div>
              <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
                Teratur Pro Business Plan
                <Sparkles className="w-5 h-5 text-amber-500" />
              </h2>
              <p className="text-sm text-slate-600 max-w-2xl">
                Solusi terlengkap untuk kedai kopi dan resto modern: Manajemen HPP resep otomatis, verifikasi OCR struk belanja dengan AI, dan multi-outlet synchronization.
              </p>

              {/* Usage quotas */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/60">
                  <span className="text-xs text-slate-400 block font-medium">Outlet Terdaftar:</span>
                  <span className="text-base font-extrabold text-slate-800">2 / 5 Outlet</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/60">
                  <span className="text-xs text-slate-400 block font-medium">Kasir POS Touchscreen:</span>
                  <span className="text-base font-extrabold text-[#337DBC]">Unlimited Akun</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/60">
                  <span className="text-xs text-slate-400 block font-medium">AI OCR Struk Belanja:</span>
                  <span className="text-base font-extrabold text-[#84C163]">428 / 500 Kuota</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 min-w-[200px]">
              <button
                onClick={() => {
                  setSelectedPlanToUpgrade("Enterprise");
                  setIsUpgradeModalOpen(true);
                }}
                className="px-5 py-3 bg-[#337DBC] hover:bg-[#286396] text-white font-bold text-sm rounded-xl shadow-sm transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <Zap className="w-4 h-4" />
                Upgrade Paket Usaha
              </button>
              <button
                onClick={() => message.info("Fitur auto-debet perpanjangan sudah aktif.")}
                className="px-5 py-3 border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold text-sm rounded-xl transition flex items-center justify-center gap-2 cursor-pointer"
              >
                Kelola Auto-Renewal
              </button>
            </div>
          </div>
        </div>

        {/* Pricing Tier Options */}
        <div>
          <h3 className="text-lg font-bold text-slate-900 mb-4">Pilihan Paket Bisnis Teratur</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Starter */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
              <div>
                <h4 className="text-base font-bold text-slate-900">Starter F&B</h4>
                <p className="text-xs text-slate-500 mt-1">Cocok untuk gerai tunggal & kedai baru buka.</p>
                <div className="mt-4 mb-5">
                  <span className="text-2xl font-black text-slate-900">
                    {billingCycle === "monthly" ? "Rp 149.000" : "Rp 119.000"}
                  </span>
                  <span className="text-xs text-slate-400"> / bulan</span>
                </div>
                <ul className="space-y-2.5 text-xs text-slate-600">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#84C163]" /> 1 Outlet Utama
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#84C163]" /> 2 Akun Kasir POS
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#84C163]" /> Laporan Transaksi Harian
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#84C163]" /> Manajemen Bahan Baku
                  </li>
                </ul>
              </div>
              <button
                onClick={() => {
                  setSelectedPlanToUpgrade("Starter F&B");
                  setIsUpgradeModalOpen(true);
                }}
                className="mt-6 w-full py-2.5 border border-slate-200 hover:border-slate-300 font-bold text-xs text-slate-700 rounded-xl transition cursor-pointer"
              >
                Pilih Starter
              </button>
            </div>

            {/* Pro - Recommended */}
            <div className="bg-white p-6 rounded-2xl border-2 border-[#84C163] shadow-md shadow-[#84C163]/10 relative flex flex-col justify-between">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#84C163] text-white text-[10px] font-black tracking-wider uppercase px-3 py-0.5 rounded-full">
                PAKET ANDA SAAT INI
              </span>
              <div>
                <h4 className="text-base font-bold text-slate-900">Pro Business</h4>
                <p className="text-xs text-slate-500 mt-1">Solusi komplit untuk kafe bertumbuh pesat.</p>
                <div className="mt-4 mb-5">
                  <span className="text-2xl font-black text-[#84C163]">
                    {billingCycle === "monthly" ? "Rp 349.000" : "Rp 279.000"}
                  </span>
                  <span className="text-xs text-slate-400"> / bulan</span>
                </div>
                <ul className="space-y-2.5 text-xs text-slate-600">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#84C163]" /> Hingga 5 Cabang Outlet
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#84C163]" /> Unlimited Akun Kasir & Shift
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#84C163]" /> 500 Scan AI Struk Belanja
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#84C163]" /> Kalkulasi HPP & Margin Resep
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#84C163]" /> Transfer Stok & Stock Opname
                  </li>
                </ul>
              </div>
              <button
                disabled
                className="mt-6 w-full py-2.5 bg-slate-100 font-bold text-xs text-slate-400 rounded-xl cursor-default"
              >
                Sedang Aktif
              </button>
            </div>

            {/* Enterprise Multi-Outlet */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
              <div>
                <h4 className="text-base font-bold text-slate-900">Enterprise Scale</h4>
                <p className="text-xs text-slate-500 mt-1">Jaringan franchise, chain resto & central kitchen.</p>
                <div className="mt-4 mb-5">
                  <span className="text-2xl font-black text-slate-900">
                    {billingCycle === "monthly" ? "Rp 899.000" : "Rp 719.000"}
                  </span>
                  <span className="text-xs text-slate-400"> / bulan</span>
                </div>
                <ul className="space-y-2.5 text-xs text-slate-600">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#84C163]" /> Unlimited Outlet Cabang
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#84C163]" /> Unlimited AI Struk Belanja
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#84C163]" /> Central Kitchen Logistics
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#84C163]" /> Dedicated Account Manager & SLA 99.9%
                  </li>
                </ul>
              </div>
              <button
                onClick={() => {
                  setSelectedPlanToUpgrade("Enterprise Scale");
                  setIsUpgradeModalOpen(true);
                }}
                className="mt-6 w-full py-2.5 bg-[#337DBC] hover:bg-[#286396] font-bold text-xs text-white rounded-xl shadow-xs transition cursor-pointer"
              >
                Upgrade ke Enterprise
              </button>
            </div>
          </div>
        </div>

        {/* Invoice History Table */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Riwayat Faktur & Pembayaran</h3>
              <p className="text-xs text-slate-500">Unduh bukti invoice resmi untuk keperluan pembukuan pajak.</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-700">
              <thead className="bg-slate-50 border-b border-slate-200/80 text-xs font-bold text-slate-500 uppercase tracking-wider">
                <tr>
                  <th className="px-5 py-3.5">Nomor Invoice</th>
                  <th className="px-5 py-3.5">Tanggal</th>
                  <th className="px-5 py-3.5">Deskripsi Paket</th>
                  <th className="px-5 py-3.5">Metode Bayar</th>
                  <th className="px-5 py-3.5 text-right">Nominal</th>
                  <th className="px-5 py-3.5 text-center">Status</th>
                  <th className="px-5 py-3.5 text-center">Faktur</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {invoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-slate-50/80 transition">
                    <td className="px-5 py-4 font-mono font-bold text-xs text-[#337DBC]">
                      {inv.invoiceNo}
                    </td>
                    <td className="px-5 py-4 text-xs text-slate-600">{inv.date}</td>
                    <td className="px-5 py-4 text-xs font-semibold text-slate-800">{inv.planName}</td>
                    <td className="px-5 py-4 text-xs text-slate-600">{inv.paymentMethod}</td>
                    <td className="px-5 py-4 text-right font-bold text-slate-900">
                      {rupiah(inv.amount)}
                    </td>
                    <td className="px-5 py-4 text-center">
                      <Tag color="success" className="rounded-full font-bold">
                        {inv.status}
                      </Tag>
                    </td>
                    <td className="px-5 py-4 text-center">
                      <button
                        onClick={() => handleDownloadInvoice(inv.invoiceNo)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#337DBC] hover:underline cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" /> PDF
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal Upgrade Plan */}
        <Modal
          title={`Konfirmasi Upgrade Paket: ${selectedPlanToUpgrade}`}
          open={isUpgradeModalOpen}
          onCancel={() => setIsUpgradeModalOpen(false)}
          footer={null}
        >
          <div className="space-y-4 pt-2">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-500">Paket yang dipilih:</span>
                <span className="font-bold text-slate-900">{selectedPlanToUpgrade}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Siklus Penagihan:</span>
                <span className="font-semibold text-slate-800">
                  {billingCycle === "monthly" ? "Bulanan" : "Tahunan (Hemat 20%)"}
                </span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-2 text-sm font-extrabold text-slate-900">
                <span>Total Tagihan:</span>
                <span className="text-[#337DBC]">
                  {selectedPlanToUpgrade === "Enterprise Scale"
                    ? billingCycle === "monthly"
                      ? "Rp 899.000"
                      : "Rp 8.628.000 / thn"
                    : "Rp 149.000"}
                </span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Pilih Metode Pembayaran
              </label>
              <Radio.Group
                value={selectedPaymentMethod}
                onChange={(e) => setSelectedPaymentMethod(e.target.value)}
                className="flex flex-col gap-2 w-full"
              >
                <div className="border border-slate-200 rounded-xl p-3 flex items-center justify-between">
                  <Radio value="bca_va">BCA Virtual Account (Otomatis)</Radio>
                  <span className="text-[10px] font-bold text-slate-400">Verifikasi Instan</span>
                </div>
                <div className="border border-slate-200 rounded-xl p-3 flex items-center justify-between">
                  <Radio value="mandiri_va">Mandiri Livin Virtual Account</Radio>
                  <span className="text-[10px] font-bold text-slate-400">Verifikasi Instan</span>
                </div>
                <div className="border border-slate-200 rounded-xl p-3 flex items-center justify-between">
                  <Radio value="qris">QRIS / GoPay / ShopeePay</Radio>
                  <QrCode className="w-4 h-4 text-slate-400" />
                </div>
                <div className="border border-slate-200 rounded-xl p-3 flex items-center justify-between">
                  <Radio value="cc">Kartu Kredit / Debit Visa & Mastercard</Radio>
                  <CreditCard className="w-4 h-4 text-slate-400" />
                </div>
              </Radio.Group>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <Button onClick={() => setIsUpgradeModalOpen(false)}>Batal</Button>
              <Button
                type="primary"
                onClick={handleProcessUpgrade}
                style={{ backgroundColor: "#337DBC", borderColor: "#337DBC" }}
              >
                Lanjutkan Pembayaran
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </DashboardLayout>
  );
};

export default BillingPage;
