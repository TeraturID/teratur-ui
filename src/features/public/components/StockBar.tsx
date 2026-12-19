import React from "react";

interface StockBarProps {
  label: string;
  valueText: string;
  valueClass: string;
  barClass: string;
  percentage: number;
}

export const StockBar: React.FC<StockBarProps> = ({
  label,
  valueText,
  valueClass,
  barClass,
  percentage,
}) => {
  return (
    <div>
      <div className="mb-1.5 flex justify-between gap-3 text-[0.7rem] font-medium">
        <span className="text-white/60">{label}</span>
        <span className={`${valueClass} font-mono`}>{valueText}</span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className={`h-full rounded-full ${barClass} transition-[width] duration-500 ease-out`}
          style={{ width: `${Math.max(0, percentage)}%` }}
        />
      </div>
    </div>
  );
};
