import React from 'react';
import { Input as AntdInput } from 'antd';
import type { InputProps } from 'antd';

export const Input: React.FC<InputProps> = (props) => {
  return <AntdInput {...props} className={`hover:border-[#84C163] focus:border-[#84C163] ${props.className || ''}`} />;
};

export const TextArea: React.FC<any> = (props) => {
  return <AntdInput.TextArea {...props} className={`hover:border-[#84C163] focus:border-[#84C163] ${props.className || ''}`} />;
};
