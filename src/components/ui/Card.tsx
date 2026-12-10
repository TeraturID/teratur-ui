import React from 'react';
import { Card as AntdCard } from 'antd';
import type { CardProps } from 'antd';

export const Card: React.FC<CardProps> = ({ className, ...props }) => {
  return (
    <AntdCard
      {...props}
      className={`shadow-sm hover:shadow-md transition-shadow duration-300 ${className || ''}`}
    />
  );
};
