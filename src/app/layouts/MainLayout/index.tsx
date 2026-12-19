import React, { useState } from "react";
import { Layout, theme, Grid } from "antd";
import { Sidebar } from "@/app/layouts/components/Sidebar";
import { MobileSidebar } from "@/app/layouts/components/MobileSidebar";
import { SidebarHeader } from "@/app/layouts/components/SidebarHeader";
import { PromoCarousel } from "@/app/layouts/components/PromoCarousel";
import { AppThemeProvider } from "@/shared/ui/ThemeConfig";

const { Content } = Layout;
const { useBreakpoint } = Grid;

interface MainLayoutProps {
  children: React.ReactNode;
  showPromo?: boolean;
}

const MainLayoutContent: React.FC<MainLayoutProps> = ({
  children,
  showPromo = true,
}) => {
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  const screens = useBreakpoint();
  const isMobile = screens.md === false;

  const toggleCollapsed = () => {
    setCollapsed(!collapsed);
  };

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
            {showPromo && <PromoCarousel />}

            <Content
              style={{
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

        {isMobile && <MobileSidebar />}
      </Layout>
    </Layout>
  );
};

export const MainLayout: React.FC<MainLayoutProps> = (props) => (
  <AppThemeProvider>
    <MainLayoutContent {...props} />
  </AppThemeProvider>
);
