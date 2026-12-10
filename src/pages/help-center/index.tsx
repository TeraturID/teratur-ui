import React, { useState } from "react";
import {
  HelpCircle,
  BookOpen,
  MessageSquare,
  PhoneCall,
  Mail,
  Search,
  ChevronDown,
  Send,
  CheckCircle2,
  LifeBuoy,
  FileText,
  ExternalLink,
} from "lucide-react";
import { Input, Button, Form, Modal, Tag } from "antd";
import DashboardLayout from "../../layouts/dashboard/default";

// ===================== TYPES =====================
interface FAQItem {
  id: string;
  category:
    | "Kasir & POS"
    | "Persediaan & Stok"
    | "Laporan & Omset"
    | "Akun & Langganan";
  question: string;
  answer: string;
}

interface QuickGuide {
  id: string;
  title: string;
  description: string;
  duration: string;
  iconColor: string;
}

// ===================== MOCK DATA =====================
const FAQ_LIST: FAQItem[] = [
  {
    id: "faq-1",
    category: "Kasir & POS",
    question:
      "Bagaimana cara melakukan transaksi pembayaran dengan QRIS di kasir TERATUR?",
    answer:
      "Pada layar Kasir POS, pilih menu yang dipesan konsumen, lalu pada metode pembayaran pilih 'QRIS'. Sistem akan menampilkan kode QRIS dinamis. Minta konsumen melakukan scan via aplikasi m-banking atau e-wallet (GoPay, OVO, Dana, dll). Setelah pembayaran berhasil, klik 'Konfirmasi Lunas' untuk mencetak struk.",
  },
  {
    id: "faq-2",
    category: "Persediaan & Stok",
    question:
      "Apa fungsi fitur Re-Order Point (ROP) dan bagaimana perhitungannya?",
    answer:
      "Fitur Re-Order Point (ROP) berfungsi memberikan peringatan otomatis saat stok bahan baku mendekati batas kritis minimum. Rumus ROP TERATUR = Stok Minimum + (Rata-rata Pemakaian Harian x Lead Time Pengiriman Supplier). Ketika sisa stok menyentuh ROP, sistem akan memberi rekomendasi jumlah barang yang harus di-order ulang.",
  },
  {
    id: "faq-3",
    category: "Laporan & Omset",
    question:
      "Apakah laporan transaksi bisa diexport ke format Excel atau PDF?",
    answer:
      "Ya! Semua laporan mulai dari Laporan Transaksi Penjualan, Laporan Pengeluaran, Laporan Stok, hingga Rekap Kasir dapat diexport dengan mudah. Cukup klik tombol 'Export' di sudut kanan atas halaman laporan lalu pilih 'Export Excel (.xlsx)' atau 'Export PDF (.pdf)'.",
  },
  {
    id: "faq-4",
    category: "Persediaan & Stok",
    question:
      "Bagaimana cara mencatat bahan baku yang rusak atau kadaluwarsa (Waste)?",
    answer:
      "Buka menu Manajemen Persediaan -> pilih tab 'Waste & Barang Rusak' -> klik tombol 'Catat Waste / Rusak'. Masukkan nama barang, jumlah terbuang, alasan (Kadaluwarsa/Rusak), dan estimasi kerugian nominal. Sistem otomatis memotong stok dan mencatatnya ke pembukuan kerugian.",
  },
  {
    id: "faq-5",
    category: "Akun & Langganan",
    question:
      "Bagaimana cara mengubah profil outlet atau mengganti password akun?",
    answer:
      "Masuk ke menu Profil di sidebar kiri. Anda dapat mengubah nama outlet, alamat, nomor telepon usaha, serta mengganti password akun pada bagian 'Keamanan Akun'.",
  },
];

const GUIDES: QuickGuide[] = [
  {
    id: "g-1",
    title: "Panduan Memulai Kasir POS",
    description: "Cara buka kasir harian, proses transaksi, dan cetak struk",
    duration: "3 Menit Read",
    iconColor: "bg-[#EFF6FF] text-[#337DBC]",
  },
  {
    id: "g-2",
    title: "Manajemen Stock Opname",
    description: "Langkah mudah rekonsiliasi selisih stok fisik vs sistem",
    duration: "4 Menit Read",
    iconColor: "bg-[#E8F5E9] text-[#2E7D32]",
  },
  {
    id: "g-3",
    title: "Konfigurasi Menu & Resep (BOM)",
    description: "Cara menghubungkan menu produk ke bahan baku otomatis",
    duration: "5 Menit Read",
    iconColor: "bg-[#FFF7ED] text-[#EA580C]",
  },
  {
    id: "g-4",
    title: "Optimasi Bisnis dengan AI Assistant",
    description: "Manfaatkan kecerdasan AI TERATUR untuk analisis omset",
    duration: "2 Menit Read",
    iconColor: "bg-[#F3E8FF] text-[#9333EA]",
  },
];

const PusatBantuanContent: React.FC = () => {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [isTicketModalOpen, setIsTicketModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [ticketForm] = Form.useForm();

  const filteredFAQ = FAQ_LIST.filter((item) => {
    const matchSearch =
      item.question.toLowerCase().includes(search.toLowerCase()) ||
      item.answer.toLowerCase().includes(search.toLowerCase());
    const matchCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    return matchSearch && matchCategory;
  });

  const handleTicketSubmit = (_values: any) => {
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setIsTicketModalOpen(false);
      ticketForm.resetFields();
    }, 2000);
  };

  return (
    <div className="space-y-6 mx-auto">
      {/* Hero Banner Search */}
      <div className="bg-gradient-to-r from-[#1E293B] via-[#0F172A] to-[#337DBC] text-white p-8 rounded-3xl shadow-lg border border-slate-700 text-center relative overflow-hidden">
        <div className="max-w-2xl mx-auto space-y-3 relative z-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-1 rounded-full bg-[#84C163]/20 text-[#84C163] border border-[#84C163]/30">
            <LifeBuoy className="w-3.5 h-3.5" /> TERATUR Support Center
          </span>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            Ada yang Bisa Kami Bantu?
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Cari jawaban cepat seputar fitur kasir, manajemen stok, laporan
            toko, atau hubungi tim customer service kami.
          </p>

          {/* Search Box */}
          <div className="pt-2 max-w-xl mx-auto">
            <Input
              prefix={<Search className="w-4 h-4 text-[#94A3B8]" />}
              placeholder="Ketik pertanyaan atau kata kunci bantuan (contoh: QRIS, Stok Opname, Reorder)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="rounded-2xl py-2.5 px-4 text-xs border-none shadow-xl"
              allowClear
            />
          </div>
        </div>
      </div>

      {/* Support Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Live Chat WhatsApp */}
        <a
          href="https://wa.me/6281234567890"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white p-5 rounded-2xl border border-[#E9EDF3] shadow-sm hover:shadow-md transition flex items-start gap-4 group"
        >
          <div className="p-3 bg-[#E8F5E9] text-[#2E7D32] rounded-2xl group-hover:scale-105 transition">
            <PhoneCall className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-[#1E293B] group-hover:text-[#2E7D32] flex items-center gap-1 transition">
              Live Chat WhatsApp{" "}
              <ExternalLink className="w-3 h-3 text-[#94A3B8]" />
            </h3>
            <p className="text-xs text-[#64748B] mt-0.5">
              Respon cepat CS kami (08:00 - 22:00 WIB)
            </p>
          </div>
        </a>

        {/* Kirim Tiket Bantuan */}
        <button
          onClick={() => setIsTicketModalOpen(true)}
          className="bg-white p-5 rounded-2xl border border-[#E9EDF3] shadow-sm hover:shadow-md transition flex items-start gap-4 text-left group"
        >
          <div className="p-3 bg-[#EFF6FF] text-[#337DBC] rounded-2xl group-hover:scale-105 transition">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-[#1E293B] group-hover:text-[#337DBC] transition">
              Kirim Tiket Bantuan
            </h3>
            <p className="text-xs text-[#64748B] mt-0.5">
              Ajukan kendala teknis & respon via email
            </p>
          </div>
        </button>

        {/* Email Support */}
        <a
          href="mailto:support@teratur.id"
          className="bg-white p-5 rounded-2xl border border-[#E9EDF3] shadow-sm hover:shadow-md transition flex items-start gap-4 group"
        >
          <div className="p-3 bg-[#FFF7ED] text-[#EA580C] rounded-2xl group-hover:scale-105 transition">
            <Mail className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-[#1E293B] group-hover:text-[#EA580C] flex items-center gap-1 transition">
              Email Support TERATUR{" "}
              <ExternalLink className="w-3 h-3 text-[#94A3B8]" />
            </h3>
            <p className="text-xs text-[#64748B] mt-0.5">support@teratur.id</p>
          </div>
        </a>
      </div>

      {/* Quick Guides Section */}
      <div className="bg-white p-6 rounded-2xl border border-[#E9EDF3] shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-[#337DBC]" />
          <h2 className="text-base font-extrabold text-[#1E293B]">
            Panduan Memulai Cepat
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {GUIDES.map((g) => (
            <div
              key={g.id}
              className="p-4 rounded-xl border border-[#E9EDF3] bg-[#F8FAFC] hover:bg-white hover:shadow-sm hover:border-[#337DBC]/30 transition space-y-2 cursor-pointer group"
            >
              <div className="flex items-center justify-between">
                <div
                  className={`p-2 rounded-xl text-xs font-bold ${g.iconColor}`}
                >
                  <FileText className="w-4 h-4" />
                </div>
                <span className="text-[10px] text-[#94A3B8] font-medium">
                  {g.duration}
                </span>
              </div>
              <h4 className="text-xs font-extrabold text-[#1E293B] group-hover:text-[#337DBC] transition">
                {g.title}
              </h4>
              <p className="text-[11px] text-[#64748B] leading-relaxed">
                {g.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-white p-6 rounded-2xl border border-[#E9EDF3] shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-[#84C163]" />
            <h2 className="text-base font-extrabold text-[#1E293B]">
              Pertanyaan Sering Diajukan (FAQ)
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              "All",
              "Kasir & POS",
              "Persediaan & Stok",
              "Laporan & Omset",
              "Akun & Langganan",
            ].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 text-xs font-bold rounded-full transition ${
                  selectedCategory === cat
                    ? "bg-[#337DBC] text-white shadow-sm"
                    : "bg-slate-100 text-[#64748B] hover:bg-slate-200"
                }`}
              >
                {cat === "All" ? "Semua FAQ" : cat}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Accordion List */}
        {filteredFAQ.length > 0 ? (
          <div className="space-y-3">
            {filteredFAQ.map((faq) => (
              <div
                key={faq.id}
                className="border border-[#E9EDF3] rounded-xl overflow-hidden"
              >
                <details className="group">
                  <summary className="flex items-center justify-between p-4 cursor-pointer bg-[#F8FAFC] group-open:bg-white transition select-none">
                    <div className="flex items-center gap-3 pr-2">
                      <Tag
                        color="blue"
                        className="rounded-full text-[10px] font-bold shrink-0"
                      >
                        {faq.category}
                      </Tag>
                      <span className="text-xs font-extrabold text-[#1E293B] group-open:text-[#337DBC] transition">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown className="w-4 h-4 text-[#94A3B8] group-open:rotate-180 transition shrink-0" />
                  </summary>
                  <div className="p-4 text-xs text-[#64748B] leading-relaxed border-t border-[#E9EDF3] bg-white">
                    {faq.answer}
                  </div>
                </details>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-[#94A3B8] text-xs">
            Tidak ada FAQ yang cocok dengan kata kunci "{search}". Coba kata
            kunci lain atau hubungi CS via WhatsApp.
          </div>
        )}
      </div>

      {/* MODAL KIRIM TIKET BANTUAN */}
      <Modal
        title={
          <div className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-[#337DBC]" /> Ajukan Tiket
            Bantuan CS
          </div>
        }
        open={isTicketModalOpen}
        onCancel={() => setIsTicketModalOpen(false)}
        footer={null}
        destroyOnClose
      >
        {isSubmitted ? (
          <div className="py-8 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-[#84C163] mx-auto animate-bounce" />
            <h3 className="text-base font-extrabold text-[#1E293B]">
              Tiket Berhasil Terkirim!
            </h3>
            <p className="text-xs text-[#64748B]">
              Tim Customer Support TERATUR akan menghubungi Anda via email dalam
              kurun waktu 1x24 jam.
            </p>
          </div>
        ) : (
          <Form
            form={ticketForm}
            layout="vertical"
            onFinish={handleTicketSubmit}
            className="mt-4"
          >
            <Form.Item
              name="subjek"
              label="Subjek Masalah / Kendala"
              rules={[{ required: true, message: "Wajib diisi" }]}
            >
              <Input placeholder="Contoh: Kode QRIS tidak muncul di kasir" />
            </Form.Item>

            <Form.Item
              name="kategori"
              label="Kategori Fitur"
              rules={[{ required: true, message: "Wajib dipilih" }]}
            >
              <select className="w-full p-2 text-xs border border-slate-300 rounded-lg">
                <option value="Kasir & Transaksi">Kasir & Transaksi POS</option>
                <option value="Persediaan & Opname">Persediaan & Opname</option>
                <option value="Laporan & Keuangan">Laporan & Keuangan</option>
                <option value="Akun & Integrasi">Akun & Integrasi</option>
              </select>
            </Form.Item>

            <Form.Item
              name="pesan"
              label="Detail Kendala"
              rules={[{ required: true, message: "Wajib diisi" }]}
            >
              <Input.TextArea
                rows={4}
                placeholder="Jelaskan secara rinci kendala yang Anda alami di aplikasi..."
              />
            </Form.Item>

            <div className="flex justify-end gap-2 mt-4">
              <Button onClick={() => setIsTicketModalOpen(false)}>Batal</Button>
              <Button
                type="primary"
                htmlType="submit"
                icon={<Send className="w-4 h-4" />}
                style={{ backgroundColor: "#337DBC", borderColor: "#337DBC" }}
              >
                Kirim Tiket
              </Button>
            </div>
          </Form>
        )}
      </Modal>
    </div>
  );
};

const PusatBantuanPage: React.FC = () => (
  <DashboardLayout>
    <PusatBantuanContent />
  </DashboardLayout>
);

export default PusatBantuanPage;
