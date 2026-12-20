import React from "react";
import { ArrowRight } from "lucide-react";
import { masterDataMenuItems } from "@/features/master-data/data/masterDataMenuItems";

export const MasterDataMenu: React.FC = () => {
  return (
    <div className="w-full flex justify-center py-2 sm:py-6">
      <div className="max-w-6xl w-full">
        {/* Responsive Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {masterDataMenuItems.map((item) => {
            const Icon = item.Icon;
            const iconTone =
              item.key === "produk" ||
              item.key === "suppliers" ||
              item.key === "warehouses"
                ? "text-[#0A0A0A]"
                : "text-white";
            return (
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
                    relative w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-2xl flex items-center justify-center ${iconTone}
                    ${item.styles.iconBg} shadow-md group-hover:shadow-xl transition-all duration-300
                    group-hover:rotate-6 group-hover:scale-105
                  `}
                  >
                    <Icon className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12" />
                  </div>
                </div>

                {/* Judul Kartu */}
                <h3 className="text-lg sm:text-xl font-bold text-[#0A0A0A] mb-2 sm:mb-3 tracking-tight z-10">
                  {item.title}
                </h3>

                {/* Deskripsi */}
                <p className="text-xs sm:text-sm text-[#525252] leading-relaxed mb-6 grow px-1 sm:px-2 z-10">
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
            );
          })}
        </div>
      </div>
    </div>
  );
};
