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
      <div className="flex justify-between text-[11px] font-semibold mb-1">
        <span className="text-slate-300">{label}</span>
        <span className={`${valueClass} font-mono`}>{valueText}</span>
      </div>
      <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
        <div
          className={`h-full ${barClass} transition-all duration-300 rounded-full`}
          style={{ width: `${Math.max(0, percentage)}%` }}
        ></div>
      </div>
    </div>
  );
};
