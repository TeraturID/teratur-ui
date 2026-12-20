import React from "react";

interface NotificationPanelActionsProps {
  onMarkAllRead: () => void;
  onClearAll: () => void;
}

export const NotificationPanelActions: React.FC<NotificationPanelActionsProps> = ({
  onMarkAllRead,
  onClearAll,
}) => (
          <div
            style={{
              padding: "10px 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: "1px solid #F6F6F6",
              flexShrink: 0,
            }}
          >
            <button
              onClick={onMarkAllRead}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: 12,
                color: "#0066FF",
                fontWeight: 600,
                padding: "4px 8px",
                borderRadius: 6,
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(0, 102, 255,0.08)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "none")}
            >
              Tandai semua dibaca
            </button>
            <button
              onClick={onClearAll}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: 12,
                color: "#525252",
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
                e.currentTarget.style.color = "#525252";
              }}
            >
              Hapus semua
            </button>
          </div>
);
