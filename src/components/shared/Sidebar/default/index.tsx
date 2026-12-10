import React from "react";
import { Menu } from "antd";
import Sider from "antd/es/layout/Sider";
import { useLocation, useNavigate } from "react-router-dom";
import { IloveTeraturCarousel, IloveTeraturLogo } from "../../../../assets";
import items2 from "../types/props";
import { ROUTES } from "../../../../router/routes";
import { LogOutIcon } from "lucide-react";

interface SidebarProps {
  collapsed: boolean;
}

// Mapping key menu ke rute aplikasi
export const menuKeyToRouteMap: Record<string, string> = {
  "dashboard-statistik": ROUTES.DASHBOARD.HOME,
  "master-data": ROUTES.DASHBOARD.MASTER_DATA.INDEX,
  persediaan: ROUTES.DASHBOARD.PERSEDIAAN,
  pengeluaran: ROUTES.DASHBOARD.PENGELUARAN,
  karyawan: ROUTES.DASHBOARD.KARYAWAN,
  "laporan-transaksi": ROUTES.DASHBOARD.LAPORAN_TRANSAKSI,
  "laporan-stok": ROUTES.DASHBOARD.LAPORAN_STOK,
  billing: ROUTES.DASHBOARD.BILLING,
  profile: ROUTES.DASHBOARD.PROFILE,
  "laporan-ai": ROUTES.DASHBOARD.CHAT_AI,
  "pusat-bantuan": ROUTES.DASHBOARD.PUSAT_BANTUAN,
};

// Mapping sebaliknya dari pathname ke key menu
export const routeToMenuKeyMap: Record<string, string> = {
  [ROUTES.DASHBOARD.HOME]: "dashboard-statistik",
  [ROUTES.DASHBOARD.MASTER_DATA.INDEX]: "master-data",
  [ROUTES.DASHBOARD.MASTER_DATA.PRODUK]: "master-data",
  [ROUTES.DASHBOARD.MASTER_DATA.BAHAN_BAKU]: "master-data",
  [ROUTES.DASHBOARD.MASTER_DATA.INVENTORY]: "master-data",
  [ROUTES.DASHBOARD.MASTER_DATA.SUPPLIERS]: "master-data",
  [ROUTES.DASHBOARD.MASTER_DATA.WAREHOUSES]: "master-data",
  [ROUTES.DASHBOARD.PERSEDIAAN]: "persediaan",
  [ROUTES.DASHBOARD.PENGELUARAN]: "pengeluaran",
  [ROUTES.DASHBOARD.KARYAWAN]: "karyawan",
  [ROUTES.DASHBOARD.LAPORAN_TRANSAKSI]: "laporan-transaksi",
  [ROUTES.DASHBOARD.LAPORAN_STOK]: "laporan-stok",
  [ROUTES.DASHBOARD.BILLING]: "billing",
  [ROUTES.DASHBOARD.PROFILE]: "profile",
  [ROUTES.DASHBOARD.CHAT_AI]: "laporan-ai",
  [ROUTES.DASHBOARD.PUSAT_BANTUAN]: "pusat-bantuan",
};

const Sidebar: React.FC<SidebarProps> = ({ collapsed }) => {
  const location = useLocation();
  const navigate = useNavigate();

  // Menentukan menu yang terpilih secara otomatis sesuai lokasi URL saat ini
  const selectedKey =
    routeToMenuKeyMap[location.pathname] || "dashboard-statistik";

  const handleMenuSelect = ({ key }: { key: string }) => {
    const targetRoute = menuKeyToRouteMap[key];
    if (targetRoute) {
      navigate(targetRoute);
    }
  };

  return (
    <>
      <style>{`
        /* SIDEBAR MENU */
        .ant-menu-inline {
          border-right: none !important;
        }

        .ant-menu-item-group-title {
          font-size: 11px !important;
          font-weight: 600 !important;
          letter-spacing: 0.8px;
          color: #64748b !important;
          padding: 12px 16px 6px 20px !important;
          margin-top: 8px;
          text-transform: uppercase;
          background: transparent !important;
        }

        .ant-menu-item-group:first-child .ant-menu-item-group-title {
          margin-top: 0;
          padding-top: 8px;
        }

        .ant-menu-item,
        .ant-menu-submenu-title {
          font-size: 13px !important;
          font-weight: 450;
          color: #334155 !important;
          margin: 2px 12px !important;
          width: calc(100% - 24px) !important;
          border-radius: 8px !important;
          padding: 0 16px !important;
          height: 40px !important;
          line-height: 40px !important;
          transition: all 0.2s ease;
        }

        .ant-menu-item .anticon,
        .ant-menu-item .lucide {
          font-size: 16px;
          color: #94a3b8 !important;
          transition: color 0.2s ease;
        }

        .ant-menu-item:hover {
          background-color: rgba(132, 193, 99, 0.06) !important;
          color: #000000 !important;
        }
        .ant-menu-item:hover .anticon,
        .ant-menu-item:hover .lucide {
          color: #337DBC !important;
        }

        .ant-menu-item-selected {
          background: #F1F5F9 !important;
          color: #1e293b !important;
          font-weight: 500;
          border-left: 2px solid #63B7B0 !important;
          border-radius: 8px !important;
        }
        .ant-menu-item-selected .anticon,
        .ant-menu-item-selected .lucide {
          color: #337DBC !important;
        }

        .ant-menu-item:active {
          background-color: #f8fafc !important;
        }

        .custom-sider-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-sider-scrollbar::-webkit-scrollbar-track {
          background: #f1f5f9;
        }
        .custom-sider-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 20px;
        }
        .custom-sider-scrollbar:hover::-webkit-scrollbar-thumb {
          background: #63b7b0;
        }
      `}</style>

      <Sider
        width={260}
        collapsedWidth={80}
        collapsed={collapsed}
        collapsible
        trigger={null}
        className="custom-sider-scrollbar"
        style={{
          background: "#FFFFFF",
          boxShadow: "1px 0 0 rgba(0, 0, 0, 0.05)",
          transition: "all 0.2s",
          height: "100vh",
          position: "sticky",
          top: 0,
          overflowY: "auto",
          overflowX: "hidden",
          zIndex: 100,
        }}
      >
        <div
          onClick={() => navigate(ROUTES.LANDING)}
          style={{
            height: collapsed ? 56 : 80,
            margin: collapsed ? "20px 12px" : "24px 20px 20px 20px",
            background: collapsed
              ? "transparent"
              : `url(${IloveTeraturCarousel}) center/cover no-repeat`,
            borderRadius: 12,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          {collapsed && (
            <img
              src={IloveTeraturLogo}
              alt="Teratur"
              style={{ height: 32, width: 32, objectFit: "contain" }}
            />
          )}
        </div>

        <div style={{ padding: "0 4px" }}>
          <Menu
            mode="inline"
            selectedKeys={[selectedKey]}
            onClick={handleMenuSelect}
            style={{ background: "transparent", border: "none" }}
            items={items2}
            theme="light"
          />
          <Menu
            mode="inline"
            style={{ background: "transparent", border: "none" }}
            theme="light"
            items={[
              {
                key: "menu-2",
                label: "Logout",
                icon: <LogOutIcon style={{ color: "red" }} size={18} />,
                onClick: () => {
                  navigate("/");
                  // SEMENTARA
                },
              },
            ]}
          />
        </div>

        {!collapsed && (
          <div
            style={{
              margin: "32px 16px 20px",
              padding: "12px",
              borderRadius: 12,
              background: "#F8FAFC",
              border: "1px solid #E2E8F0",
              textAlign: "center",
              fontSize: "11px",
              color: "#475569",
            }}
          >
            <div className="mb-2">
              <span style={{ fontWeight: 500, color: "#337DBC" }}>
                Teratur Pro
              </span>
              <br />
              <span style={{ fontSize: "10px" }}>Analytics & Laporan</span>
            </div>
          </div>
        )}
        <div className="pt-8" />
      </Sider>
    </>
  );
};

export default Sidebar;
