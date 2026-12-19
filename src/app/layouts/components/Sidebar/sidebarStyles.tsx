import React from "react";

export const SidebarStyles: React.FC = () => (
  <style>{`
    .ant-menu-inline { border-right: none !important; }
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
    .ant-menu-item:hover .lucide { color: #337DBC !important; }
    .ant-menu-item-selected {
      background: #F1F5F9 !important;
      color: #1e293b !important;
      font-weight: 500;
      border-left: 2px solid #63B7B0 !important;
      border-radius: 8px !important;
    }
    .ant-menu-item-selected .anticon,
    .ant-menu-item-selected .lucide { color: #337DBC !important; }
    .ant-menu-item:active { background-color: #f8fafc !important; }
    .custom-sider-scrollbar::-webkit-scrollbar { width: 4px; }
    .custom-sider-scrollbar::-webkit-scrollbar-track { background: #f1f5f9; }
    .custom-sider-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 20px; }
    .custom-sider-scrollbar:hover::-webkit-scrollbar-thumb { background: #63b7b0; }
  `}</style>
);
