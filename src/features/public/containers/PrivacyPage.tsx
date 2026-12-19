import React from "react";
import { ShieldCheck } from "lucide-react";
import { PublicLayout } from "@/app/layouts/PublicLayout";
import { Seo } from "@/shared/ui/Seo";
import { ROUTES } from "@/shared/constants/routes";
import { LegalDocument } from "@/features/public/components/LegalDocument";

const sections = [
  {
    title: "1. Informasi yang Kami Kumpulkan",
    body: "Kami mengumpulkan data yang Anda berikan saat mendaftar dan menggunakan layanan, seperti nama, alamat email, nomor telepon, nama bisnis, data outlet, data produk, transaksi, dan informasi stok. Kami juga mencatat data perangkat serta log aktivitas untuk menjaga keamanan layanan.",
  },
  {
    title: "2. Cara Kami Menggunakan Data",
    body: "Data digunakan untuk menyediakan dan meningkatkan layanan, memproses transaksi, menampilkan laporan bisnis, memberikan dukungan pelanggan, mengirim informasi produk, serta memenuhi kewajiban hukum yang berlaku.",
  },
  {
    title: "3. Dasar Pengolahan Data",
    body: "Kami memproses data berdasarkan persetujuan Anda, pelaksanaan perjanjian layanan, kepentingan yang sah untuk mengamankan dan mengembangkan layanan, serta kewajiban hukum yang berlaku di Indonesia.",
  },
  {
    title: "4. Berbagi Data dengan Pihak Ketiga",
    body: "Kami tidak menjual data pribadi Anda. Data dapat dibagikan kepada penyedia layanan pendukung seperti penyedia cloud, pembayaran, dan komunikasi, hanya sebatas yang diperlukan untuk menjalankan layanan dan dengan kewajiban menjaga kerahasiaan.",
  },
  {
    title: "5. Penyimpanan dan Keamanan",
    body: "Data disimpan pada infrastruktur cloud dengan enkripsi saat transit dan kontrol akses berbasis peran. Kami menerapkan langkah teknis dan organisasi yang wajar untuk melindungi data dari akses, perubahan, atau penghapusan yang tidak sah.",
  },
  {
    title: "6. Retensi Data",
    body: "Kami menyimpan data selama akun Anda aktif atau selama diperlukan untuk menyediakan layanan dan memenuhi kewajiban hukum. Setelah tidak diperlukan, data akan dihapus atau dianonimkan sesuai kebijakan internal dan ketentuan yang berlaku.",
  },
  {
    title: "7. Hak Anda",
    body: "Anda berhak mengakses, memperbarui, memperbaiki, atau meminta penghapusan data pribadi Anda. Anda juga dapat menarik persetujuan atau meminta pembatasan pengolahan dengan menghubungi tim kami di info@teratur.id.",
  },
  {
    title: "8. Cookie dan Teknologi Serupa",
    body: "Kami menggunakan cookie dan penyimpanan lokal untuk menjaga sesi login, mengingat preferensi, dan memahami penggunaan layanan. Anda dapat mengatur cookie melalui pengaturan browser, namun beberapa fitur mungkin tidak berfungsi optimal.",
  },
  {
    title: "9. Perubahan Kebijakan",
    body: "Kebijakan ini dapat diperbarui dari waktu ke waktu. Perubahan penting akan kami informasikan melalui email atau pemberitahuan di aplikasi. Versi terbaru selalu tersedia di halaman ini.",
  },
  {
    title: "10. Hubungi Kami",
    body: "Untuk pertanyaan terkait privasi dan perlindungan data, hubungi kami di info@teratur.id atau melalui halaman Kontak. Kantor kami berada di Jl. Trans Sulawesi No. 88, Kota Palu, Sulawesi Tengah 94111.",
  },
];

export const PrivacyPage: React.FC = () => {
  return (
    <PublicLayout>
      <Seo
        title="Kebijakan Privasi"
        description="Kebijakan Privasi Teratur.Id menjelaskan bagaimana data pribadi dan data bisnis Anda dikumpulkan, digunakan, disimpan, dan dilindungi."
        path={ROUTES.PRIVACY}
      />
      <LegalDocument
        icon={ShieldCheck}
        badge="Kebijakan Privasi"
        title="Privasi Anda, Prioritas Kami"
        updatedText="Terakhir diperbarui: 1 Oktober 2026. Halaman ini menjelaskan bagaimana Teratur.Id mengelola dan melindungi data Anda."
        intro="Dengan menggunakan layanan Teratur.Id, Anda menyetujui praktik yang dijelaskan dalam kebijakan ini. Kami berkomitmen menjaga kerahasiaan data pribadi maupun data operasional bisnis Anda."
        sections={sections}
        footerQuestion="Ada pertanyaan tentang privasi data Anda?"
      />
    </PublicLayout>
  );
};
