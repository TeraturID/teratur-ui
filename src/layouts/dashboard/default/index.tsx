import React, { useState } from "react";
import {
  // Breadcrumb,
  Layout,
  theme,
  Grid,
} from "antd";
import {
  MobilSidebar,
  PromoCarousel,
  // PromoCarousel,
  Sidebar,
  SidebarHeader,
} from "../../../components";

const { Content } = Layout;
const { useBreakpoint } = Grid;

interface Props {
  children: React.ReactNode;
  showPromo?: boolean;
}

const DashboardLayout: React.FC<Props> = ({ children, showPromo = true }) => {
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  const screens = useBreakpoint();

  // Asumsikan layar mobile jika ukuran layarnya lebih kecil dari 'md' (768px)
  const isMobile = screens.md === false;

  const toggleCollapsed = () => {
    setCollapsed(!collapsed);
  };

  return (
    <Layout style={{ minHeight: "100vh", background: "#F8FAFC" }}>
      {/* 1. Sider Desktop: Hanya dirender jika BUKAN layar mobile */}
      {!isMobile && <Sidebar collapsed={collapsed} />}

      {/* Layout Dalam */}
      <Layout style={{ background: "transparent", minHeight: "100vh" }}>
        {/* Header Tetap Digunakan */}
        <SidebarHeader
          collapsed={collapsed}
          toggleCollapsed={toggleCollapsed}
          colorBgContainer={colorBgContainer}
        />

        {/* Wrapper Flex agar Footer selalu di bawah jika konten sedikit */}
        <div className="flex flex-col flex-grow">
          {/* Area Konten Utama */}
          <div
            className="flex-grow"
            style={{
              padding: isMobile ? "0 16px 24px" : "0 24px 32px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* <Breadcrumb
              items={[
                { title: "Home" },
                { title: "Modul" },
                { title: "Dashboard" },
              ]}
              style={{ margin: "16px 0", fontSize: isMobile ? 12 : 14 }}
            /> */}

            {/* ===========<INFO CAROUSEL FOR ADS>============ */}
            {showPromo && <PromoCarousel />}

            <Content
              style={{
                // padding: isMobile ? 16 : 24,
                // background: colorBgContainer,
                borderRadius: borderRadiusLG,
                // Shadow yang konsisten dengan tema elegan Teratur
                boxShadow: "0 4px 20px rgba(51, 125, 188, 0.03)",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                flexGrow: 1, // Memastikan content box mengisi ruang yang ada
              }}
            >
              {children}
            </Content>
          </div>

          {/* 
            Footer diletakkan di LUAR padding konten utama agar lebarnya maksimal,
            dan TEPAT DI BAWAH konten agar selalu mengikuti panjang halaman.
          */}
          {/* <Footer /> */}
        </div>

        {/* 2. Bottom Nav Mobile: Hanya dirender jika DI layar mobile */}
        {isMobile && <MobilSidebar />}
      </Layout>
    </Layout>
  );
};

export default DashboardLayout;
