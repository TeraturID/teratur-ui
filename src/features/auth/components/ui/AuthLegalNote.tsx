import React from "react";

interface AuthLegalNoteProps {
  children?: React.ReactNode;
  className?: string;
}

export const AuthLegalNote: React.FC<AuthLegalNoteProps> = ({
  children,
  className = "",
}) => (
  <p className={`text-[12px] leading-[1.55] text-[#525252] ${className}`}>
    {children ?? "Terenkripsi SSL 256-bit. Data Anda aman bersama kami."}
  </p>
);
