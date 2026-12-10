import React from 'react';
import { ConfigProvider } from 'antd';

export const themeConfig = {
  token: {
    colorPrimary: '#84C163', // Hijau Utama
    colorInfo: '#337DBC',    // Biru Utama
    colorSuccess: '#97D06F', // Hijau Muda
    colorWarning: '#63B7B0', // Teal (untuk inovasi/keseimbangan)
    colorError: '#ff4d4f',
    colorTextBase: '#000000', // Hitam
    borderRadius: 6,
    fontFamily: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },
  components: {
    Button: {
      colorPrimary: '#84C163',
      colorPrimaryHover: '#97D06F',
      colorLink: '#337DBC',
      colorLinkHover: '#4A9AD9',
    },
    Input: {
      colorPrimary: '#84C163',
      controlOutline: 'rgba(132, 193, 99, 0.1)',
    },
    Select: {
      colorPrimary: '#84C163',
      controlOutline: 'rgba(132, 193, 99, 0.1)',
    },
    Card: {
      fontWeightHead: 600,
      headerHeight: 48,
    },
  },
};

export const AppThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ConfigProvider theme={themeConfig}>
    {children}
  </ConfigProvider>
);
