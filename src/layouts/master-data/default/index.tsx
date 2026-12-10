import React, { useState } from "react";
import { Breadcrumb, Layout, theme, Grid } from "antd";
import {
  MobilSidebar,
  PromoCarousel,
  Sidebar,
  SidebarHeader,
} from "../../../components";

const { Content } = Layout;
const { useBreakpoint } = Grid;

interface Props {
  children: React.ReactNode;
}

const MasterDataLayout: React.FC<Props> = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  const screens = useBreakpoint();
  const isMobile = screens.md === false;

  const toggleCollapsed = () => setCollapsed(!collapsed);

  return (
    <Layout style={{ minHeight: "100vh", background: "#F8FAFC" }}>
      {!isMobile && <Sidebar collapsed={collapsed} />}

      <Layout style={{ background: "transparent", minHeight: "100vh" }}>
        <SidebarHeader
          collapsed={collapsed}
          toggleCollapsed={toggleCollapsed}
          colorBgContainer={colorBgContainer}
        />

        <div className="flex flex-col flex-grow">
          <div
            className="flex-grow"
            style={{
              padding: isMobile ? "0 16px 24px" : "0 24px 32px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Breadcrumb
              items={[
                { title: "Home" },
                { title: "Modul" },
                { title: "Master Produk" },
              ]}
              style={{ margin: "16px 0", fontSize: isMobile ? 12 : 14 }}
            />

            <PromoCarousel />

            <Content
              style={{
                padding: isMobile ? 16 : 24,
                background: colorBgContainer,
                borderRadius: borderRadiusLG,
                boxShadow: "0 4px 20px rgba(51, 125, 188, 0.03)",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                flexGrow: 1,
              }}
            >
              {children}
            </Content>
          </div>
        </div>

        {isMobile && <MobilSidebar />}
      </Layout>
    </Layout>
  );
};

export default MasterDataLayout;
