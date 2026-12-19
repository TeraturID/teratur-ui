import React from 'react';
import { Card as AntdCard, type CardProps } from 'antd';

export const Card: React.FC<CardProps> = ({ className, ...props }) => {
  return (
    <AntdCard
      {...props}
      className={`shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-[translate,box-shadow,border-color] duration-300 ease-out ${className || ''}`}
    />
  );
};
