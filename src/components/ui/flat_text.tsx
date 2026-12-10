import React from "react";

interface props {
  text: string;
  cls?: string;
}

const Flattext: React.FC<props> = ({ text, cls = "text-[#84C163]" }) => {
  return (
    <>
      <span
        className={`text font-extrabold uppercase tracking-wider px-2.5 py-1  rounded-md inline-block ${cls}`}
      >
        {text}
      </span>
    </>
  );
};

export default Flattext;
