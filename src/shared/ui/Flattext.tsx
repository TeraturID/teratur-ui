import React from "react";

interface FlattextProps {
  text: string;
  cls?: string;
}

export const Flattext: React.FC<FlattextProps> = ({
  text,
  cls = "text-[#48C92B]",
}) => {
  return (
    <span
      className={`text font-extrabold uppercase tracking-wider px-2.5 py-1  rounded-md inline-block ${cls}`}
    >
      {text}
    </span>
  );
};
