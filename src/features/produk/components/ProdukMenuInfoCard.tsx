import React from "react";

interface ProdukMenuInfoCardProps {
  nama: string;
  onNamaChange: (value: string) => void;
  kategori: string;
  onKategoriChange: (value: string) => void;
  sku: string;
  onSkuChange: (value: string) => void;
  harga: number;
  onHargaChange: (value: number) => void;
  jenis: string;
  onJenisChange: (value: string) => void;
  onGenerateSku: () => void;
}

export const ProdukMenuInfoCard: React.FC<ProdukMenuInfoCardProps> = ({
  nama,
  onNamaChange,
  kategori,
  onKategoriChange,
  sku,
  onSkuChange,
  harga,
  onHargaChange,
  jenis,
  onJenisChange,
  onGenerateSku,
}) => {
  return (
    <div className="bg-white border border-[#E2E2E2]/80 rounded-2xl shadow-sm shadow-[#E2E2E2]/50 p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#525252] mb-1.5">
              Nama Menu
            </label>
            <input
              type="text"
              value={nama}
              onChange={(e) => onNamaChange(e.target.value)}
              className="w-full px-4 py-2.5 border border-[#E2E2E2] rounded-xl text-sm text-[#0A0A0A] bg-white placeholder:text-[#525252] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/30 focus:border-[#0066FF] transition"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#525252] mb-1.5">
              Kategori
            </label>
            <input
              type="text"
              value={kategori}
              onChange={(e) => onKategoriChange(e.target.value)}
              className="w-full px-4 py-2.5 border border-[#E2E2E2] rounded-xl text-sm text-[#0A0A0A] bg-white placeholder:text-[#525252] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/30 focus:border-[#0066FF] transition"
            />
          </div>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#525252] mb-1.5">
              SKU Produk
            </label>
            <input
              type="text"
              value={sku}
              onChange={(e) => onSkuChange(e.target.value)}
              placeholder="Contoh: P-EKSP01"
              className="w-full px-4 py-2.5 border border-[#E2E2E2] rounded-xl text-sm text-[#0A0A0A] bg-white placeholder:text-[#525252] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/30 focus:border-[#0066FF] transition"
            />
          </div>
          <button
            type="button"
            onClick={onGenerateSku}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-dashed border-[#48C92B] bg-[#ECFAE9] text-[#0066FF] rounded-xl font-bold text-xs hover:bg-[#ECFAE9] transition cursor-pointer"
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
            >
              <path d="M12 2l2.4 7.2H22l-6 4.6L18.4 22 12 17.3 5.6 22 8 13.8 2 9.2h7.6z" />
            </svg>
            Buat SKU Otomatis
          </button>
          <p className="text-xs text-[#525252] mt-1">
            Kode singkat dibuat dari inisial nama menu.
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#525252] mb-1.5">
            Harga Menu
          </label>
          <input
            type="number"
            value={harga}
            onChange={(e) => onHargaChange(Number(e.target.value))}
            className="w-full px-4 py-2.5 border border-[#E2E2E2] rounded-xl text-sm text-[#0A0A0A] bg-white placeholder:text-[#525252] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/30 focus:border-[#0066FF] transition"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#525252] mb-1.5">
            Jenis Menu
          </label>
          <select
            value={jenis}
            onChange={(e) => onJenisChange(e.target.value)}
            className="w-full px-4 py-2.5 border border-[#E2E2E2] rounded-xl text-sm text-[#525252] bg-white focus:outline-none focus:ring-2 focus:ring-[#0066FF]/30 focus:border-[#0066FF] transition appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2210%22 height=%226%22><path d=%22M0 0l5 6 5-6z%22 fill=%22%238A93A6%22/></svg>')] bg-no-repeat bg-[right_12px_center] pr-8"
          >
            <option>Diracik saat order</option>
            <option>Stok jadi (ready stock)</option>
            <option>Pre-order</option>
          </select>
        </div>
      </div>
    </div>
  );
};
