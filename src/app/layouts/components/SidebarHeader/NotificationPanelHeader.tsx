import React from "react";

interface NotificationPanelHeaderProps {
  unreadCount: number;
  onClose: () => void;
}

export const NotificationPanelHeader: React.FC<NotificationPanelHeaderProps> = ({
  unreadCount,
  onClose,
}) => (
        <div
          style={{
            padding: "20px 20px 16px",
            borderBottom: "1px solid #E2E2E2",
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
                background: "linear-gradient(135deg, #0066FF, #0052CC)",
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
              <div style={{ fontWeight: 700, fontSize: 15, color: "#0A0A0A", lineHeight: 1.2 }}>
                Notifikasi
              </div>
              {unreadCount > 0 && (
                <div style={{ fontSize: 12, color: "#525252" }}>
                  {unreadCount} belum dibaca
                </div>
              )}
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              border: "none",
              background: "#F6F6F6",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#525252",
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#E2E2E2")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#F6F6F6")}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
);
