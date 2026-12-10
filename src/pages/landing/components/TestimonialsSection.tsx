import React from "react";
import { Quote, Star } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Rina Kusuma",
    role: "Owner Coffee Shop, Jakarta",
    quote:
      "Kasir TERATUR jauh lebih cepat dan simpel dibanding sistem lama kami. Kasir langsung bisa pakai tanpa training panjang.",
  },
  {
    name: "Dewi Puspita",
    role: "Owner Kafe Susu, Bandung",
    quote:
      "Sebelum pakai TERATUR, kami sering kehabisan susu di tengah rush hour. Sekarang dengan ROP alert, tidak pernah lagi kejadian seperti itu.",
  },
  {
    name: "Hendra Gunawan",
    role: "F&B Manager, 5 Cabang",
    quote:
      "Auto Stock Deduction benar-benar game changer. Tim kami tidak perlu lagi input stok manual setelah setiap transaksi.",
  },
  {
    name: "Bagas Wibowo",
    role: "Manager F&B Chain, Surabaya",
    quote:
      "Fitur QRIS-nya seamless banget. Pelanggan bayar, langsung konfirmasi, tidak pernah ada transaksi pending.",
  },
];

const TestimonialsSection: React.FC = () => {
  return (
    <section id="testimoni" className="py-10 sm:py-16 border-t border-slate-100">
      <div
        className="text-center max-w-2xl mx-auto mb-8 sm:mb-12 px-4"
        data-aos="fade-up"
      >
        <span className="text-[11px] font-bold text-[#84C163] uppercase tracking-wider bg-[#84C163]/10 px-2.5 py-1 rounded-md">
          TESTIMONI PENGGUNA
        </span>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 mt-2 mb-3 leading-tight">
          Dipakai oleh Pelaku F&amp;B
          <br className="hidden sm:block" /> yang Ingin Lebih Teratur
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-medium">
          Cerita nyata dari pemilik outlet dan manajer yang memakai Teratur.Id
          untuk merapikan operasional harian.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-8">
        {TESTIMONIALS.map((item, index) => (
          <figure
            key={item.name}
            className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            data-aos="fade-up"
            data-aos-delay={index * 50}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(5)].map((_, star) => (
                    <Star
                      key={star}
                      className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <Quote className="w-6 h-6 text-[#84C163]/25" />
              </div>
              <blockquote className="text-sm text-slate-600 leading-relaxed">
                “{item.quote}”
              </blockquote>
            </div>

            <figcaption className="flex items-center gap-3 pt-5 mt-5 border-t border-slate-100">
              <div className="w-10 h-10 rounded-full bg-[#84C163]/15 text-[#609942] flex items-center justify-center font-extrabold text-sm shrink-0">
                {item.name.charAt(0)}
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900">
                  {item.name}
                </div>
                <div className="text-[11px] text-slate-400 font-medium">
                  {item.role}
                </div>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default TestimonialsSection;
