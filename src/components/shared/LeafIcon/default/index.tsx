// src/components/LeafIcon.tsx
import React from "react";

interface LeafIconProps {
  className?: string;
  strokeWidth?: number;
}

const LeafIcon: React.FC<LeafIconProps> = ({
  className = "leaf-icon w-5 h-5",
  strokeWidth = 2,
}) => {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2C8 6 4 10 4 14c0 4 4 8 8 8s8-4 8-8c0-4-4-8-8-8z" />
      <path d="M12 2v20" />
      <path d="M12 6c-2 0-4 2-4 4" />
    </svg>
  );
};

export default LeafIcon;
