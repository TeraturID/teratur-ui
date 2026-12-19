import React from 'react';
import { Input as AntdInput } from 'antd';
import type { InputProps, TextAreaProps } from 'antd/es/input';

export const Input: React.FC<InputProps> = (props) => {
  return (
    <AntdInput
      {...props}
      className={`hover:border-[#84C163] focus:border-[#84C163] ${props.className || ''}`}
    />
  );
};

export const TextArea: React.FC<TextAreaProps> = (props) => {
  return (
    <AntdInput.TextArea
      {...props}
      className={`hover:border-[#84C163] focus:border-[#84C163] ${props.className || ''}`}
    />
  );
};
