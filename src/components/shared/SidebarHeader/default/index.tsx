import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Tooltip, Dropdown, Avatar, Grid } from "antd";
import type { MenuProps } from "antd";
import { Header } from "antd/es/layout/layout";
import {
  MenuUnfoldOutlined,
  MenuFoldOutlined,
  SunOutlined,
  MoonOutlined,
  UserOutlined,
  SettingOutlined,
  LogoutOutlined,
  DownOutlined,
} from "@ant-design/icons";
import { ROUTES } from "../../../../router/routes";
import { useAuth } from "../../../../hooks/useAuth";

const { useBreakpoint } = Grid;

interface SidebarHeaderProps {
  collapsed: boolean;
  toggleCollapsed: () => void;
  colorBgContainer?: string;
}

const SidebarHeader: React.FC<SidebarHeaderProps> = ({
  collapsed,
  toggleCollapsed,
  colorBgContainer = "#ffffff",
}) => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const screens = useBreakpoint();

  // Deteksi mobile breakpoint (di bawah md / 768px)
  const isMobile = screens.md === false;

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleProfileMenuClick: MenuProps["onClick"] = ({ key }) => {
    switch (key) {
      case "profile":
        navigate(ROUTES.DASHBOARD.PROFILE);
        break;
      case "settings":
        navigate(ROUTES.DASHBOARD.PROFILE);
        break;
      case "logout":
        logout();
        navigate(ROUTES.AUTH.LOGIN);
        break;
      default:
        break;
    }
  };

  const profileMenuItems: MenuProps["items"] = [
    { key: "profile", icon: <UserOutlined />, label: "Profil Saya" },
    { key: "settings", icon: <SettingOutlined />, label: "Pengaturan Akun" },
    { type: "divider" },
    {
      key: "logout",
      danger: true,
      icon: <LogoutOutlined />,
      label: <span className="font-medium">Keluar</span>,
    },
  ];

  // ===================== NOTIFICATION STATE =====================
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "stock",
      title: "Stok Rendah",
      message: "5 produk mencapai batas minimum stok. Segera lakukan restok.",
      time: "2 menit lalu",
      read: false,
    },
    {
      id: 2,
      type: "stock",
      title: "Stok Rendah",
      message: "Kopi Arabica tersisa 3 kg, di bawah batas minimum (10 kg).",
      time: "15 menit lalu",
      read: false,
    },
    {
      id: 3,
      type: "transaction",
      title: "Transaksi Baru",
      message: "Transaksi #TRX-20240825-001 berhasil. Total Rp 245.000.",
      time: "5 menit lalu",
      read: false,
    },
    {
      id: 4,
      type: "transaction",
      title: "Transaksi Baru",
      message: "3 transaksi baru masuk dalam 1 jam terakhir.",
      time: "1 jam lalu",
      read: true,
    },
    {
      id: 5,
      type: "report",
      title: "Laporan Mingguan",
      message: "Laporan minggu ini siap. Penjualan naik 12% dari minggu lalu.",
      time: "1 hari lalu",
      read: false,
    },
    {
      id: 6,
      type: "update",
      title: "Pembaruan Sistem",
      message: "Teratur v2.4.0 tersedia. Fitur baru: Ekspor laporan ke PDF.",
      time: "3 hari lalu",
      read: true,
    },
  ]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const markOneRead = (id: number) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const getNotifIcon = (type: string) => {
    switch (type) {
      case "stock":
        return (
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: "rgba(245, 158, 11, 0.12)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 9v4M12 17h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
                stroke="#F59E0B"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        );
      case "transaction":
        return (
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: "rgba(51, 125, 188, 0.12)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                stroke="#337DBC"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        );
      case "report":
        return (
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: "rgba(132, 193, 99, 0.15)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                stroke="#84C163"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        );
      case "update":
      default:
        return (
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: "rgba(99, 183, 176, 0.15)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                stroke="#63B7B0"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        );
    }
  };

  return (
    <>
      <style>{`
        .teratur-header-btn {
          transition: all 0.3s ease !important;
        }
        .teratur-header-btn:hover {
          color: #337DBC !important;
          background-color: rgba(51, 125, 188, 0.08) !important;
        }
        
        .teratur-profile-menu .ant-dropdown-menu {
          padding: 6px !important;
          border-radius: 10px !important;
          box-shadow: 0 10px 25px rgba(0,0,0,0.08) !important;
        }
        .teratur-profile-menu .ant-dropdown-menu-item {
          border-radius: 6px !important;
          padding: 6px 12px !important;
          color: #64748B !important;
        }
        .teratur-profile-menu .ant-dropdown-menu-item:hover:not(.ant-dropdown-menu-item-danger) {
          background-color: #F6FAF7 !important;
          color: #000000 !important;
        }
        .teratur-profile-menu .ant-dropdown-menu-item:hover:not(.ant-dropdown-menu-item-danger) .anticon {
          color: #337DBC !important;
        }

        /* Notification Panel */
        .notif-overlay {
          position: fixed;
          inset: 0;
          z-index: 1200;
          background: rgba(0,0,0,0.25);
          backdrop-filter: blur(2px);
          animation: fadeInOverlay 0.2s ease;
        }
        @keyframes fadeInOverlay {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .notif-panel {
          position: fixed;
          top: 0;
          right: 0;
          height: 100vh;
          width: 380px;
          max-width: 100vw;
          background: #fff;
          z-index: 1300;
          box-shadow: -8px 0 32px rgba(0,0,0,0.12);
          display: flex;
          flex-direction: column;
          animation: slideInPanel 0.3s cubic-bezier(0.4,0,0.2,1);
        }
        @media (max-width: 480px) {
          .notif-panel { width: 100vw; }
        }
        @keyframes slideInPanel {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        .notif-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 14px 20px;
          border-bottom: 1px solid #F1F5F9;
          cursor: pointer;
          transition: background 0.2s;
          position: relative;
        }
        .notif-item:hover {
          background: #F8FAFC;
        }
        .notif-item.unread {
          background: #FAFCFF;
        }
        .notif-item.unread::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 3px;
          background: linear-gradient(180deg, #337DBC, #63B7B0);
          border-radius: 0 2px 2px 0;
        }
        .notif-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #337DBC;
          flex-shrink: 0;
          margin-top: 6px;
        }
        .notif-badge {
          position: absolute;
          top: -4px;
          right: -4px;
          min-width: 18px;
          height: 18px;
          border-radius: 9px;
          background: #EF4444;
          color: #fff;
          font-size: 10px;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0 4px;
          border: 2px solid #fff;
          line-height: 1;
        }
      `}</style>

      <Header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 999,
          padding: isMobile ? "0 12px" : "0 24px",
          background: colorBgContainer,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: isMobile ? 56 : 64,
          borderBottom: "1px solid #E2E8F0",
          boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.02)",
          transition: "all 0.3s ease",
        }}
      >
        {/* SISI KIRI: Tombol Toggle Menu & Judul */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: isMobile ? 8 : 16,
            minWidth: 0,
            flex: 1,
          }}
        >
          {/* Tombol Toggle Disembunyikan Saat Versi Mobile */}
          {!isMobile && (
            <Tooltip
              title={collapsed ? "Buka Menu" : "Tutup Menu"}
              placement="bottomLeft"
            >
              <Button
                type="text"
                className="teratur-header-btn"
                icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                onClick={toggleCollapsed}
                style={{
                  fontSize: "16px",
                  width: 36,
                  height: 36,
                  color: "#64748B",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: 8,
                  flexShrink: 0,
                }}
              />
            </Tooltip>
          )}

          <div
            style={{
              fontWeight: 700,
              fontSize: isMobile ? 16 : 18,
              color: "#000000",
              letterSpacing: "-0.5px",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            Dashboard Utama
          </div>
        </div>

        {/* SISI KANAN: Notification + Theme Toggle + Profile Menu */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: isMobile ? 8 : 12,
            flexShrink: 0,
          }}
        >
          {/* Notification Bell Button */}
          <Tooltip title="Notifikasi" placement="bottom">
            <div style={{ position: "relative", display: "inline-flex" }}>
              <Button
                type="text"
                className="teratur-header-btn"
                onClick={() => setIsNotifOpen(true)}
                style={{
                  fontSize: isMobile ? "14px" : "16px",
                  width: isMobile ? 32 : 36,
                  height: isMobile ? 32 : 36,
                  color: "#64748B",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "50%",
                  background: "#F8FAFC",
                  position: "relative",
                }}
                icon={
                  <svg
                    width={isMobile ? 15 : 17}
                    height={isMobile ? 15 : 17}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                  </svg>
                }
              />
              {unreadCount > 0 && (
                <span className="notif-badge">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              )}
            </div>
          </Tooltip>

          <Tooltip
            title={isDarkMode ? "Mode Terang" : "Mode Gelap"}
            placement="bottom"
          >
            <Button
              type="text"
              className="teratur-header-btn"
              icon={
                isDarkMode ? (
                  <SunOutlined style={{ color: "#F59E0B" }} />
                ) : (
                  <MoonOutlined />
                )
              }
              onClick={toggleTheme}
              style={{
                fontSize: isMobile ? "14px" : "16px",
                width: isMobile ? 32 : 36,
                height: isMobile ? 32 : 36,
                color: "#64748B",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "50%",
                background: "#F8FAFC",
              }}
            />
          </Tooltip>

          {/* Garis Pemisah */}
          <div style={{ height: 20, width: 1, background: "#E2E8F0" }} />

          <Dropdown
            menu={{ items: profileMenuItems, onClick: handleProfileMenuClick }}
            placement="bottomRight"
            trigger={["click"]}
            overlayClassName="teratur-profile-menu"
            arrow={{ pointAtCenter: true }}
          >
            <div
              className={`
                flex items-center gap-1 cursor-pointer rounded-full transition-all duration-200 border bg-white group
                p-[2px] md:pr-2 
                border-slate-200 hover:border-[#337DBC] hover:bg-[#337DBC]/5
              `}
            >
              <Avatar
                size={isMobile ? 24 : 26}
                icon={<UserOutlined />}
                style={{
                  background: "linear-gradient(135deg, #337DBC, #63B7B0)",
                  color: "#FFFFFF",
                  border: "1px solid #FFFFFF",
                  boxShadow: "0 1px 3px rgba(51, 125, 188, 0.15)",
                }}
              />
              {!isMobile && (
                <div className="flex items-center gap-1">
                  <span className="text-black font-semibold text-xs transition-colors group-hover:text-[#337DBC]">
                    {user?.fullName || "Admin"}
                  </span>
                  <DownOutlined className="text-[8px] text-slate-400 transition-colors group-hover:text-[#337DBC]" />
                </div>
              )}
            </div>
          </Dropdown>
        </div>
      </Header>

      {/* ===================== NOTIFICATION PANEL ===================== */}
      {isNotifOpen && (
        <>
          {/* Overlay */}
          <div
            className="notif-overlay"
            onClick={() => setIsNotifOpen(false)}
          />

          {/* Panel */}
          <div className="notif-panel">
            {/* Panel Header */}
            <div
              style={{
                padding: "20px 20px 16px",
                borderBottom: "1px solid #E2E8F0",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexShrink: 0,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    background: "linear-gradient(135deg, #337DBC, #63B7B0)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                  </svg>
                </div>
                <div>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: 15,
                      color: "#0F172A",
                      lineHeight: 1.2,
                    }}
                  >
                    Notifikasi
                  </div>
                  {unreadCount > 0 && (
                    <div style={{ fontSize: 12, color: "#64748B" }}>
                      {unreadCount} belum dibaca
                    </div>
                  )}
                </div>
              </div>
              <button
                onClick={() => setIsNotifOpen(false)}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  border: "none",
                  background: "#F1F5F9",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#64748B",
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "#E2E8F0")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "#F1F5F9")
                }
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Action Bar */}
            {notifications.length > 0 && (
              <div
                style={{
                  padding: "10px 20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  borderBottom: "1px solid #F1F5F9",
                  flexShrink: 0,
                }}
              >
                <button
                  onClick={markAllRead}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontSize: 12,
                    color: "#337DBC",
                    fontWeight: 600,
                    padding: "4px 8px",
                    borderRadius: 6,
                    transition: "background 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background =
                      "rgba(51,125,188,0.08)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "none")
                  }
                >
                  Tandai semua dibaca
                </button>
                <button
                  onClick={clearAll}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontSize: 12,
                    color: "#94A3B8",
                    fontWeight: 500,
                    padding: "4px 8px",
                    borderRadius: 6,
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#FEF2F2";
                    e.currentTarget.style.color = "#EF4444";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "none";
                    e.currentTarget.style.color = "#94A3B8";
                  }}
                >
                  Hapus semua
                </button>
              </div>
            )}

            {/* Notification List */}
            <div style={{ overflowY: "auto", flex: 1 }}>
              {notifications.length === 0 ? (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    height: "100%",
                    gap: 12,
                    padding: 40,
                    color: "#94A3B8",
                  }}
                >
                  <svg
                    width="52"
                    height="52"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#CBD5E1"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                  </svg>
                  <div style={{ textAlign: "center" }}>
                    <div
                      style={{
                        fontWeight: 600,
                        color: "#475569",
                        marginBottom: 4,
                      }}
                    >
                      Tidak ada notifikasi
                    </div>
                    <div style={{ fontSize: 13 }}>
                      Semua notifikasi sudah bersih
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  {/* Group: Stok Rendah */}
                  {notifications.some((n) => n.type === "stock") && (
                    <>
                      <div
                        style={{
                          padding: "10px 20px 6px",
                          fontSize: 11,
                          fontWeight: 700,
                          color: "#F59E0B",
                          textTransform: "uppercase",
                          letterSpacing: "0.06em",
                          background: "#FFFBEB",
                          borderBottom: "1px solid #FDE68A",
                          display: "flex",
                          alignItems: "center",
                          gap: 6,
                        }}
                      >
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#F59E0B"
                          strokeWidth="2.5"
                        >
                          <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                          <line x1="12" y1="9" x2="12" y2="13" />
                          <line x1="12" y1="17" x2="12.01" y2="17" />
                        </svg>
                        Stok Rendah
                      </div>
                      {notifications
                        .filter((n) => n.type === "stock")
                        .map((n) => (
                          <div
                            key={n.id}
                            className={`notif-item ${!n.read ? "unread" : ""}`}
                            onClick={() => markOneRead(n.id)}
                          >
                            {getNotifIcon(n.type)}
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div
                                style={{
                                  fontWeight: n.read ? 500 : 700,
                                  fontSize: 13,
                                  color: "#1E293B",
                                  marginBottom: 3,
                                }}
                              >
                                {n.title}
                              </div>
                              <div
                                style={{
                                  fontSize: 12,
                                  color: "#64748B",
                                  lineHeight: 1.5,
                                  marginBottom: 4,
                                }}
                              >
                                {n.message}
                              </div>
                              <div
                                style={{ fontSize: 11, color: "#94A3B8" }}
                              >
                                {n.time}
                              </div>
                            </div>
                            {!n.read && <div className="notif-dot" style={{ background: "#F59E0B" }} />}
                          </div>
                        ))}
                    </>
                  )}

                  {/* Group: Transaksi Baru */}
                  {notifications.some((n) => n.type === "transaction") && (
                    <>
                      <div
                        style={{
                          padding: "10px 20px 6px",
                          fontSize: 11,
                          fontWeight: 700,
                          color: "#337DBC",
                          textTransform: "uppercase",
                          letterSpacing: "0.06em",
                          background: "#EFF6FF",
                          borderBottom: "1px solid #BFDBFE",
                          borderTop: "1px solid #F1F5F9",
                          display: "flex",
                          alignItems: "center",
                          gap: 6,
                        }}
                      >
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#337DBC"
                          strokeWidth="2.5"
                        >
                          <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                        </svg>
                        Transaksi Baru
                      </div>
                      {notifications
                        .filter((n) => n.type === "transaction")
                        .map((n) => (
                          <div
                            key={n.id}
                            className={`notif-item ${!n.read ? "unread" : ""}`}
                            onClick={() => markOneRead(n.id)}
                          >
                            {getNotifIcon(n.type)}
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div
                                style={{
                                  fontWeight: n.read ? 500 : 700,
                                  fontSize: 13,
                                  color: "#1E293B",
                                  marginBottom: 3,
                                }}
                              >
                                {n.title}
                              </div>
                              <div
                                style={{
                                  fontSize: 12,
                                  color: "#64748B",
                                  lineHeight: 1.5,
                                  marginBottom: 4,
                                }}
                              >
                                {n.message}
                              </div>
                              <div
                                style={{ fontSize: 11, color: "#94A3B8" }}
                              >
                                {n.time}
                              </div>
                            </div>
                            {!n.read && <div className="notif-dot" />}
                          </div>
                        ))}
                    </>
                  )}

                  {/* Group: Laporan Mingguan */}
                  {notifications.some((n) => n.type === "report") && (
                    <>
                      <div
                        style={{
                          padding: "10px 20px 6px",
                          fontSize: 11,
                          fontWeight: 700,
                          color: "#16A34A",
                          textTransform: "uppercase",
                          letterSpacing: "0.06em",
                          background: "#F0FDF4",
                          borderBottom: "1px solid #BBF7D0",
                          borderTop: "1px solid #F1F5F9",
                          display: "flex",
                          alignItems: "center",
                          gap: 6,
                        }}
                      >
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#16A34A"
                          strokeWidth="2.5"
                        >
                          <path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        Laporan Mingguan
                      </div>
                      {notifications
                        .filter((n) => n.type === "report")
                        .map((n) => (
                          <div
                            key={n.id}
                            className={`notif-item ${!n.read ? "unread" : ""}`}
                            onClick={() => markOneRead(n.id)}
                          >
                            {getNotifIcon(n.type)}
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div
                                style={{
                                  fontWeight: n.read ? 500 : 700,
                                  fontSize: 13,
                                  color: "#1E293B",
                                  marginBottom: 3,
                                }}
                              >
                                {n.title}
                              </div>
                              <div
                                style={{
                                  fontSize: 12,
                                  color: "#64748B",
                                  lineHeight: 1.5,
                                  marginBottom: 4,
                                }}
                              >
                                {n.message}
                              </div>
                              <div
                                style={{ fontSize: 11, color: "#94A3B8" }}
                              >
                                {n.time}
                              </div>
                            </div>
                            {!n.read && <div className="notif-dot" style={{ background: "#16A34A" }} />}
                          </div>
                        ))}
                    </>
                  )}

                  {/* Group: Sistem Update */}
                  {notifications.some((n) => n.type === "update") && (
                    <>
                      <div
                        style={{
                          padding: "10px 20px 6px",
                          fontSize: 11,
                          fontWeight: 700,
                          color: "#0891B2",
                          textTransform: "uppercase",
                          letterSpacing: "0.06em",
                          background: "#ECFEFF",
                          borderBottom: "1px solid #A5F3FC",
                          borderTop: "1px solid #F1F5F9",
                          display: "flex",
                          alignItems: "center",
                          gap: 6,
                        }}
                      >
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#0891B2"
                          strokeWidth="2.5"
                        >
                          <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                        Pembaruan Sistem
                      </div>
                      {notifications
                        .filter((n) => n.type === "update")
                        .map((n) => (
                          <div
                            key={n.id}
                            className={`notif-item ${!n.read ? "unread" : ""}`}
                            onClick={() => markOneRead(n.id)}
                          >
                            {getNotifIcon(n.type)}
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div
                                style={{
                                  fontWeight: n.read ? 500 : 700,
                                  fontSize: 13,
                                  color: "#1E293B",
                                  marginBottom: 3,
                                }}
                              >
                                {n.title}
                              </div>
                              <div
                                style={{
                                  fontSize: 12,
                                  color: "#64748B",
                                  lineHeight: 1.5,
                                  marginBottom: 4,
                                }}
                              >
                                {n.message}
                              </div>
                              <div
                                style={{ fontSize: 11, color: "#94A3B8" }}
                              >
                                {n.time}
                              </div>
                            </div>
                            {!n.read && <div className="notif-dot" style={{ background: "#0891B2" }} />}
                          </div>
                        ))}
                    </>
                  )}
                </>
              )}
            </div>

            {/* Panel Footer */}
            <div
              style={{
                padding: "14px 20px",
                borderTop: "1px solid #E2E8F0",
                flexShrink: 0,
                background: "#FAFAFA",
              }}
            >
              <button
                style={{
                  width: "100%",
                  padding: "10px",
                  background: "linear-gradient(135deg, #337DBC, #63B7B0)",
                  border: "none",
                  borderRadius: 8,
                  color: "#fff",
                  fontWeight: 600,
                  fontSize: 13,
                  cursor: "pointer",
                  transition: "opacity 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.9")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                onClick={() => setIsNotifOpen(false)}
              >
                Lihat Semua Aktivitas
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default SidebarHeader;
