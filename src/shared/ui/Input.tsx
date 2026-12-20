import React from 'react';
import { Input as AntdInput } from 'antd';
import type { InputProps, TextAreaProps } from 'antd/es/input';

export const Input: React.FC<InputProps> = (props) => {
  return (
    <AntdInput
      {...props}
      className={`hover:border-[#0066FF] focus:border-[#0066FF] ${props.className || ''}`}
    />
  );
};

export const TextArea: React.FC<TextAreaProps> = (props) => {
  return (
    <AntdInput.TextArea
      {...props}
      className={`hover:border-[#0066FF] focus:border-[#0066FF] ${props.className || ''}`}
    />
  );
};
