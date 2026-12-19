import React from "react";

export const SidebarHeaderStyles: React.FC = () => (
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
    .notif-item:hover { background: #F8FAFC; }
    .notif-item.unread { background: #FAFCFF; }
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
);
