import React from "react";
import { Button, Tooltip } from "antd";
import { MenuFoldOutlined, MenuUnfoldOutlined } from "@ant-design/icons";

interface HeaderLeftProps {
  collapsed: boolean;
  isMobile: boolean;
  onToggleCollapsed: () => void;
}

export const HeaderLeft: React.FC<HeaderLeftProps> = ({
  collapsed,
  isMobile,
  onToggleCollapsed,
}) => (
      <div style={{ display: "flex", alignItems: "center", gap: isMobile ? 8 : 16, minWidth: 0, flex: 1 }}>
        {!isMobile && (
          <Tooltip title={collapsed ? "Buka Menu" : "Tutup Menu"} placement="bottomLeft">
            <Button
              type="text"
              className="teratur-header-btn"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={onToggleCollapsed}
              style={{
                fontSize: "16px",
                width: 36,
                height: 36,
                color: "#525252",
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
            color: "#0A0A0A",
            letterSpacing: "-0.5px",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          Dashboard Utama
        </div>
      </div>
);
