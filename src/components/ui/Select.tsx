import React from 'react';
import { Select as AntdSelect } from 'antd';
import type { SelectProps } from 'antd';

export const Select: React.FC<SelectProps> = (props) => {
  return (
    <AntdSelect
      {...props}
      className={`w-full ${props.className || ''}`}
      style={{ minWidth: 120, ...props.style }}
    />
  );
};
