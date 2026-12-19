import React from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

const itemClass =
  "flex items-start gap-3 text-[0.82rem] leading-relaxed text-white/65";
const linkClass = "transition-colors hover:text-white";

export const FooterContactColumn: React.FC = () => (
  <div className="space-y-4 sm:col-span-2 lg:col-span-4">
    <h4 className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-white/40">
      Hubungi Kami
    </h4>
    <ul className="space-y-3">
      <li className={itemClass}>
        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#84c163]" />
        <span>
          Jl. Trans Sulawesi No. 88, Kota Palu,
          <br />
          Sulawesi Tengah 94111
        </span>
      </li>
      <li className={itemClass}>
        <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#84c163]" />
        <a href="mailto:info@teratur.id" className={linkClass}>
          info@teratur.id
        </a>
      </li>
      <li className={itemClass}>
        <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#84c163]" />
        <a
          href="https://wa.me/6282199887766"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          +62 821-9988-7766
        </a>
      </li>
      <li className={itemClass}>
        <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#84c163]" />
        <span>Senin - Minggu, 08:00 - 22:00 WITA</span>
      </li>
    </ul>
  </div>
);
