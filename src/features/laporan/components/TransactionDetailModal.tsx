import React from "react";
import { Modal, Button } from "antd";
import { Receipt, Printer } from "lucide-react";
import type { TransactionRecord } from "../types";

interface TransactionDetailModalProps {
  selectedTxDetail: TransactionRecord | null;
  onClose: () => void;
}

export const TransactionDetailModal: React.FC<TransactionDetailModalProps> = ({
  selectedTxDetail,
  onClose,
}) => (
  <Modal
    title={
      <div className="flex items-center gap-2">
        <Receipt className="w-4 h-4 text-[#337DBC]" /> Detail Struk
        Penjualan
      </div>
    }
    open={!!selectedTxDetail}
    onCancel={onClose}
    footer={
      <div className="flex justify-end gap-2">
        <Button onClick={onClose}>Tutup</Button>
        <Button
          type="primary"
          icon={<Printer className="w-4 h-4" />}
          style={{ backgroundColor: "#337DBC", borderColor: "#337DBC" }}
        >
          Cetak Struk
        </Button>
      </div>
    }
    destroyOnClose
    width={480}
  >
    {selectedTxDetail && (
      <div className="mt-4 space-y-4 text-xs">
        {/* Header Struk */}
        <div className="text-center pb-3 border-b border-dashed border-slate-300">
          <h3 className="font-extrabold text-base text-[#1E293B]">
            KOPI TERATUR FLAGSHIP
          </h3>
          <p className="text-[#64748B]">
            Jl. Sudirman No. 45, Jakarta Pusat
          </p>
          <p className="text-[#94A3B8] font-mono mt-1">
            {selectedTxDetail.noNota}
          </p>
        </div>

        {/* Info Waktu & Kasir */}
        <div className="grid grid-cols-2 gap-2 text-[#64748B] bg-slate-50 p-2.5 rounded-xl border border-slate-200">
          <div>
            <span>Waktu:</span>{" "}
            <span className="font-semibold text-[#1E293B] block">
              {selectedTxDetail.waktu}
            </span>
          </div>
          <div>
            <span>Kasir:</span>{" "}
            <span className="font-semibold text-[#1E293B] block">
              {selectedTxDetail.kasir}
            </span>
          </div>
          <div>
            <span>Layanan:</span>{" "}
            <span className="font-semibold text-[#1E293B] block">
              {selectedTxDetail.tipePesanan}
            </span>
          </div>
          <div>
            <span>Bayar:</span>{" "}
            <span className="font-semibold text-[#337DBC] block">
              {selectedTxDetail.metodePembayaran}
            </span>
          </div>
        </div>

        {/* List Items */}
        <div className="space-y-2 py-2">
          <div className="font-bold text-[#1E293B] border-b pb-1">
            Daftar Menu:
          </div>
          {selectedTxDetail.items.map((item, idx) => (
            <div
              key={idx}
              className="flex justify-between items-center text-xs"
            >
              <div>
                <div className="font-medium text-[#1E293B]">
                  {item.namaItem}
                </div>
                <div className="text-[10px] text-[#94A3B8]">
                  {item.jumlah} x Rp{" "}
                  {item.hargaSatuan.toLocaleString("id-ID")}
                </div>
              </div>
              <div className="font-semibold text-[#1E293B]">
                Rp {item.totalHarga.toLocaleString("id-ID")}
              </div>
            </div>
          ))}
        </div>

        {/* Kalkulasi Rincian Pembayaran */}
        <div className="border-t border-dashed border-slate-300 pt-3 space-y-1.5">
          <div className="flex justify-between text-[#64748B]">
            <span>Subtotal</span>
            <span>
              Rp {selectedTxDetail.subtotal.toLocaleString("id-ID")}
            </span>
          </div>
          {selectedTxDetail.diskon > 0 && (
            <div className="flex justify-between text-[#DC2626]">
              <span>Diskon / Promo</span>
              <span>
                -Rp {selectedTxDetail.diskon.toLocaleString("id-ID")}
              </span>
            </div>
          )}
          <div className="flex justify-between text-[#64748B]">
            <span>Pajak (PB1 10%)</span>
            <span>Rp {selectedTxDetail.pajak.toLocaleString("id-ID")}</span>
          </div>
          <div className="flex justify-between text-[#1E293B] font-extrabold text-sm pt-2 border-t border-slate-200">
            <span>TOTAL BAYAR</span>
            <span className="text-[#2E7D32]">
              Rp {selectedTxDetail.totalBayar.toLocaleString("id-ID")}
            </span>
          </div>
        </div>
      </div>
    )}
  </Modal>
);
