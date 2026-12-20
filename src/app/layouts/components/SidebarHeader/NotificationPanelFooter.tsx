import React from "react";

interface NotificationPanelFooterProps {
  onClose: () => void;
}

export const NotificationPanelFooter: React.FC<NotificationPanelFooterProps> = ({
  onClose,
}) => (
        <div
          style={{
            padding: "14px 20px",
            borderTop: "1px solid #E2E2E2",
            flexShrink: 0,
            background: "#F6F6F6",
          }}
        >
          <button
            style={{
              width: "100%",
              padding: "10px",
              background: "linear-gradient(135deg, #0066FF, #0052CC)",
              border: "none",
              borderRadius: 8,
              color: "#FFFFFF",
              fontWeight: 600,
              fontSize: 13,
              cursor: "pointer",
              transition: "opacity 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.9")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            onClick={onClose}
          >
            Lihat Semua Aktivitas
          </button>
        </div>
);
