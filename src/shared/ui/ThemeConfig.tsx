import React from 'react';
import { ConfigProvider } from 'antd';

import { themeConfig } from './themeConfig';

export const AppThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ConfigProvider theme={themeConfig}>
    {children}
  </ConfigProvider>
);
