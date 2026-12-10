import React from 'react';
import { Button as AntdButton } from 'antd';
import type { ButtonProps } from 'antd';

export const Button: React.FC<ButtonProps> = (props) => {
  return <AntdButton {...props} />;
};
