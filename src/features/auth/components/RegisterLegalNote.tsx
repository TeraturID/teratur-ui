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
      className="underline underline-offset-2 transition-colors hover:text-[#030303]"
    >
      Syarat &amp; Ketentuan
    </Link>{" "}
    dan{" "}
    <Link
      to={ROUTES.PRIVACY}
      className="underline underline-offset-2 transition-colors hover:text-[#030303]"
    >
      Kebijakan Privasi
    </Link>{" "}
    Teratur.Id. Data Anda dienkripsi dan tersimpan aman.
  </AuthLegalNote>
);
