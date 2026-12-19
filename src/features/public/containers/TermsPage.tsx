import React from "react";
import { Link } from "react-router-dom";
import { FileText } from "lucide-react";
import { PublicLayout } from "@/app/layouts/PublicLayout";
import { Seo } from "@/shared/ui/Seo";
import { ROUTES } from "@/shared/constants/routes";

const sections = [
  {
    title: "1. Penerimaan Ketentuan",
    body: "Dengan membuat akun atau menggunakan layanan Teratur.Id, Anda menyatakan telah membaca, memahami, dan menyetujui Syarat & Ketentuan ini. Jika Anda mewakili suatu badan usaha, Anda menyatakan berwenang untuk mengikat badan usaha tersebut.",
  },
  {
    title: "2. Akun dan Keamanan",
    body: "Anda bertanggung jawab menjaga kerahasiaan kredensial akun dan seluruh aktivitas yang terjadi di dalamnya. Segera hubungi kami jika terdapat akses tidak sah atau dugaan kebocoran akun.",
  },
  {
    title: "3. Penggunaan Layanan",
    body: "Layanan hanya boleh digunakan untuk kegiatan bisnis yang sah. Anda dilarang menggunakan layanan untuk aktivitas yang melanggar hukum, menyalahgunakan sistem, mengganggu keamanan, atau merugikan pengguna lain.",
  },
  {
    title: "4. Langganan dan Pembayaran",
    body: "Paket berbayar ditagihkan sesuai periode yang dipilih. Harga, fitur, dan masa uji coba dapat berubah dengan pemberitahuan sebelumnya. Keterlambatan pembayaran dapat menyebabkan pembatasan atau penangguhan layanan.",
  },
  {
    title: "5. Pembatalan dan Pengembalian Dana",
    body: "Anda dapat berhenti berlangganan kapan saja. Layanan tetap aktif hingga akhir periode yang telah dibayar. Pengembalian dana mengikuti kebijakan yang berlaku dan tidak berlaku untuk periode yang sudah berjalan, kecuali ditentukan lain oleh hukum.",
  },
  {
    title: "6. Hak Kekayaan Intelektual",
    body: "Seluruh perangkat lunak, merek, desain, dan materi Teratur.Id dilindungi hukum. Anda memperoleh lisensi terbatas dan tidak eksklusif untuk menggunakan layanan sesuai ketentuan, dan tidak boleh menyalin, menjual, atau mendistribusikan tanpa izin tertulis.",
  },
  {
    title: "7. Data dan Konten Anda",
    body: "Anda tetap memiliki data bisnis yang Anda masukkan. Anda memberikan izin kepada kami untuk memproses data tersebut guna menyediakan layanan, sesuai Kebijakan Privasi yang berlaku.",
  },
  {
    title: "8. Ketersediaan Layanan",
    body: "Kami berupaya menjaga layanan tetap tersedia dan andal. Namun, pemeliharaan terjadwal, gangguan jaringan, atau kejadian di luar kendali kami dapat menyebabkan layanan tidak tersedia sementara.",
  },
  {
    title: "9. Batasan Tanggung Jawab",
    body: "Sepanjang diizinkan hukum, Teratur.Id tidak bertanggung jawab atas kerugian tidak langsung, kehilangan keuntungan, atau kehilangan data akibat penggunaan layanan yang tidak sesuai ketentuan. Tanggung jawab kami dibatasi pada jumlah yang dibayarkan dalam periode tertentu.",
  },
  {
    title: "10. Perubahan Ketentuan",
    body: "Kami dapat memperbarui Syarat & Ketentuan ini. Perubahan material akan diberitahukan melalui email atau aplikasi. Dengan tetap menggunakan layanan setelah perubahan berlaku, Anda dianggap menyetujui ketentuan yang diperbarui.",
  },
  {
    title: "11. Hukum yang Berlaku",
    body: "Ketentuan ini diatur oleh hukum Republik Indonesia. Sengketa akan diselesaikan secara musyawarah terlebih dahulu, dan jika tidak tercapai, melalui forum yang berwenang di Indonesia.",
  },
  {
    title: "12. Hubungi Kami",
    body: "Untuk pertanyaan mengenai ketentuan ini, hubungi info@teratur.id atau kunjungi halaman Kontak. Kantor kami berada di Jl. Trans Sulawesi No. 88, Kota Palu, Sulawesi Tengah 94111.",
  },
];

export const TermsPage: React.FC = () => {
  return (
    <PublicLayout>
      <Seo
        title="Syarat & Ketentuan"
        description="Syarat dan Ketentuan penggunaan layanan Teratur.Id, termasuk hak, kewajiban, langganan, pembayaran, dan batasan tanggung jawab."
        path={ROUTES.TERMS}
      />

      <div className="pt-16 pb-16 sm:pt-20 sm:pb-20 max-w-4xl mx-auto">
        <div className="text-center space-y-4 mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#84C163]/15 text-[#84C163] border border-[#84C163]/30 text-xs font-extrabold uppercase tracking-wider">
            <FileText className="w-4 h-4" />
            Syarat &amp; Ketentuan
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
            Aturan Penggunaan Layanan
          </h1>
          <p className="text-sm sm:text-base text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Terakhir diperbarui: 1 Oktober 2026. Mohon baca ketentuan berikut
            sebelum menggunakan layanan Teratur.Id.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-10 space-y-8">
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Syarat &amp; Ketentuan ini merupakan perjanjian antara Anda dengan
            Teratur.Id. Dengan mendaftar atau menggunakan layanan, Anda
            menyetujui seluruh ketentuan di bawah ini.
          </p>

          {sections.map((section) => (
            <section key={section.title} className="space-y-2">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                {section.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {section.body}
              </p>
            </section>
          ))}

          <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-slate-500">
              Butuh klarifikasi mengenai ketentuan ini?
            </p>
            <Link
              to={ROUTES.KONTAK}
              className="inline-flex items-center justify-center bg-[#84C163] hover:bg-[#72ad52] text-white font-bold text-xs px-5 py-3 rounded-xl transition-colors"
            >
              Hubungi Tim Kami
            </Link>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
};

