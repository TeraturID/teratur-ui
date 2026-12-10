import React from "react";
import { Database, Package, Boxes, Truck, Warehouse, ArrowRight } from "lucide-react";
import { ROUTES } from "../../../../router/routes";

const MasterDataMenu: React.FC = () => {
  const menuItems = [
    {
      key: "bahan_baku",
      title: "Master Bahan Baku",
      link: ROUTES.DASHBOARD.MASTER_DATA.BAHAN_BAKU,
      icon: <Database className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12" />,
      description: "Kelola data bahan mentah, harga beli satuan, dan batas stok minimal.",
      primary: "#337DBC",
      light: "#4A9AD9",
      styles: {
        iconBg: "bg-gradient-to-br from-[#337DBC] to-[#4A9AD9]",
        badge:
          "bg-[#337DBC]/10 text-[#337DBC] group-hover:bg-[#337DBC] group-hover:text-white",
        border: "border-[#337DBC]/20 group-hover:border-[#337DBC]",
        shadow:
          "shadow-md shadow-[#337DBC]/5 group-hover:shadow-xl group-hover:shadow-[#337DBC]/15",
      },
    },
    {
      key: "produk",
      title: "Master Produk & Resep",
      link: ROUTES.DASHBOARD.MASTER_DATA.PRODUK,
      icon: <Package className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12" />,
      description: "Kelola resep menu, penetapan harga jual, kalkulasi HPP & margin laba.",
      primary: "#84C163",
      light: "#97D06F",
      styles: {
        iconBg: "bg-gradient-to-br from-[#84C163] to-[#97D06F]",
        badge:
          "bg-[#84C163]/10 text-[#84C163] group-hover:bg-[#84C163] group-hover:text-white",
        border: "border-[#84C163]/20 group-hover:border-[#84C163]",
        shadow:
          "shadow-md shadow-[#84C163]/5 group-hover:shadow-xl group-hover:shadow-[#84C163]/15",
      },
    },
    {
      key: "inventory",
      title: "Master Persediaan (Stock)",
      link: ROUTES.DASHBOARD.MASTER_DATA.INVENTORY,
      icon: <Boxes className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12" />,
      description:
        "Pantau stok fisik on-hand, posisi persediaan, dan riwayat mutasi barang.",
      primary: "#63B7B0",
      light: "#78C6C0",
      styles: {
        iconBg: "bg-gradient-to-br from-[#63B7B0] to-[#78C6C0]",
        badge:
          "bg-[#63B7B0]/10 text-[#63B7B0] group-hover:bg-[#63B7B0] group-hover:text-white",
        border: "border-[#63B7B0]/20 group-hover:border-[#63B7B0]",
        shadow:
          "shadow-md shadow-[#63B7B0]/5 group-hover:shadow-xl group-hover:shadow-[#63B7B0]/15",
      },
    },
    {
      key: "suppliers",
      title: "Master Supplier / Vendor",
      link: ROUTES.DASHBOARD.MASTER_DATA.SUPPLIERS,
      icon: <Truck className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12" />,
      description:
        "Kelola data vendor pemasok bahan, kontak PIC pemesanan, dan lead time kirim.",
      primary: "#F59E0B",
      light: "#FBBF24",
      styles: {
        iconBg: "bg-gradient-to-br from-[#F59E0B] to-[#FBBF24]",
        badge:
          "bg-[#F59E0B]/10 text-[#F59E0B] group-hover:bg-[#F59E0B] group-hover:text-white",
        border: "border-[#F59E0B]/20 group-hover:border-[#F59E0B]",
        shadow:
          "shadow-md shadow-[#F59E0B]/5 group-hover:shadow-xl group-hover:shadow-[#F59E0B]/15",
      },
    },
    {
      key: "warehouses",
      title: "Master Gudang & Storage",
      link: ROUTES.DASHBOARD.MASTER_DATA.WAREHOUSES,
      icon: <Warehouse className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12" />,
      description:
        "Kelola titik lokasi penyimpanan, monitor suhu chiller, dan kapasitas simpan.",
      primary: "#8B5CF6",
      light: "#A78BFA",
      styles: {
        iconBg: "bg-gradient-to-br from-[#8B5CF6] to-[#A78BFA]",
        badge:
          "bg-[#84C163]/10 text-[#8B5CF6] group-hover:bg-[#8B5CF6] group-hover:text-white",
        border: "border-[#8B5CF6]/20 group-hover:border-[#8B5CF6]",
        shadow:
          "shadow-md shadow-[#8B5CF6]/5 group-hover:shadow-xl group-hover:shadow-[#8B5CF6]/15",
      },
    },
  ];

  return (
    <div className="w-full flex justify-center py-2 sm:py-6">
      <div className="max-w-6xl w-full">
        {/* Responsive Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {menuItems.map((item) => (
            <a
              key={item.key}
              href={item.link}
              className={`
                group relative rounded-2xl p-5 sm:p-6 lg:p-8 text-center border cursor-pointer
                flex flex-col items-center h-full backdrop-blur-sm bg-white/90 hover:bg-white
                transition-all duration-300 ease-out hover:-translate-y-1.5 active:scale-[0.98]
                ${item.styles.border} ${item.styles.shadow}
                overflow-hidden z-10
              `}
              style={{ WebkitTapHighlightColor: "transparent" }}
            >
              {/* Efek Latar Halus */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-300 z-0"
                style={{
                  background: `linear-gradient(to right, ${item.primary}, ${item.light})`,
                }}
              />

              {/* Icon Container */}
              <div className="relative mb-4 sm:mb-6 z-10">
                <div
                  className="absolute inset-0 rounded-2xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500 scale-110"
                  style={{
                    background: `linear-gradient(to bottom right, ${item.primary}, ${item.light})`,
                  }}
                />
                <div
                  className={`
                    relative w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-2xl flex items-center justify-center text-white
                    ${item.styles.iconBg} shadow-md group-hover:shadow-xl transition-all duration-300
                    group-hover:rotate-6 group-hover:scale-105
                  `}
                >
                  {item.icon}
                </div>
              </div>

              {/* Judul Kartu */}
              <h3 className="text-lg sm:text-xl font-bold text-[#1E293B] mb-2 sm:mb-3 tracking-tight z-10">
                {item.title}
              </h3>

              {/* Deskripsi */}
              <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed mb-6 grow px-1 sm:px-2 z-10">
                {item.description}
              </p>

              {/* Tombol Aksi */}
              <div
                className={`
                  inline-flex items-center px-5 py-2 sm:px-6 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold 
                  transition-all duration-300 gap-2 z-10
                  ${item.styles.badge}
                `}
              >
                <span>Kelola</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </div>

              {/* Dekorasi Aksen Sudut */}
              <div className="absolute top-0 right-0 w-20 h-20 sm:w-24 sm:h-24 opacity-5 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none z-0">
                <div
                  className="absolute -top-10 -right-10 w-20 h-20 sm:w-24 sm:h-24 rotate-45 rounded-3xl"
                  style={{ backgroundColor: item.primary }}
                />
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MasterDataMenu;
