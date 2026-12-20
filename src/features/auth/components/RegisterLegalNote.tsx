import React from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/shared/constants/routes";
import { AuthLegalNote } from "./ui/AuthLegalNote";

interface RegisterLegalNoteProps {
  className?: string;
}

export const RegisterLegalNote: React.FC<RegisterLegalNoteProps> = ({
  className = "",
}) => (
  <AuthLegalNote className={className}>
    Dengan membuat akun, Anda menyetujui{" "}
    <Link
      to={ROUTES.TERMS}
      className="rounded-sm underline underline-offset-2 transition-colors hover:text-[#0A0A0A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF]"
    >
      Syarat &amp; Ketentuan
    </Link>{" "}
    dan{" "}
    <Link
      to={ROUTES.PRIVACY}
      className="rounded-sm underline underline-offset-2 transition-colors hover:text-[#0A0A0A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF]"
    >
      Kebijakan Privasi
    </Link>{" "}
    Teratur.Id. Data Anda dienkripsi dan tersimpan aman.
  </AuthLegalNote>
);
