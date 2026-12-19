import React from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

export const FooterContactColumn: React.FC = () => (
  <>
          <div className="sm:col-span-2 lg:col-span-4 space-y-3">
            <h4 className="font-bold text-white tracking-wider uppercase">
              Hubungi Kami
            </h4>
            <ul className="space-y-3 text-slate-400 font-medium">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#84C163] shrink-0 mt-0.5" />
                <span>
                  Jl. Trans Sulawesi No. 88, Kota Palu,
                  <br />
                  Sulawesi Tengah 94111
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#84C163]" />
                <a
                  href="mailto:info@teratur.id"
                  className="hover:text-[#84C163] transition-colors"
                >
                  info@teratur.id
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#84C163]" />
                <a
                  href="https://wa.me/6282199887766"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#84C163] transition-colors"
                >
                  +62 821-9988-7766
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#84C163]" />
                <span>Senin - Minggu, 08:00 - 22:00 WITA</span>
              </li>
            </ul>
          </div>
  </>
);
