import React from "react";
import { Clock, CheckCircle2 } from "lucide-react";

export const PromoStatusCard: React.FC = () => (
          <div className="hidden lg:flex lg:col-span-3 flex-col justify-between p-4 bg-white rounded-2xl border border-slate-200/80 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-md transition-all duration-300">
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Outlet Buka
                </span>
                <span className="text-[11px] font-medium text-slate-500 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-slate-400" />
                  Shift Pagi
                </span>
              </div>
              <h4 className="text-sm font-bold text-slate-900 leading-snug">
                TERATUR Resto & Cafe
              </h4>
              <p className="text-xs text-slate-500 mt-1">
                Kasir: <span className="font-semibold text-slate-700">Julian W.</span>
              </p>
            </div>

            <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between mt-2">
              <span className="text-[11px] text-slate-500">Operasional POS</span>
              <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Normal
              </span>
            </div>
          </div>
);
