import React from "react";
import { Modal, Button } from "antd";
import { Receipt, Printer } from "lucide-react";
import { useOutlets } from "@/features/core/hooks/useOutlets";
import { authStorage } from "@/shared/lib/authStorage";
import { printTransactionReceipt } from "../utils/receiptPrinter";
import type { TransactionRecord } from "../types";

interface TransactionDetailModalProps {
  selectedTxDetail: TransactionRecord | null;
  onClose: () => void;
}

export const TransactionDetailModal: React.FC<TransactionDetailModalProps> = ({
  selectedTxDetail,
  onClose,
}) => {
  const { outlets } = useOutlets();
  const activeOutletId = authStorage.getActiveOutletId();
  const outlet = outlets.find((item) => item.id === activeOutletId);
  const outletAddress = [outlet?.address, outlet?.city]
    .filter(Boolean)
    .join(", ");

  const handlePrint = () => {
    if (selectedTxDetail) {
      printTransactionReceipt(selectedTxDetail, outlet);
    }
  };

  return (
    <Modal
      title={
        <div className="flex items-center gap-2">
          <Receipt className="w-4 h-4 text-[#0066FF]" /> Detail Struk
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
            onClick={handlePrint}
            style={{ backgroundColor: "#0066FF", borderColor: "#0066FF" }}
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
          <div className="text-center pb-3 border-b border-dashed border-[#E2E2E2]">
            <h3 className="font-extrabold text-base text-[#0A0A0A]">
              {outlet?.name || "Outlet"}
            </h3>
            {outletAddress && (
              <p className="text-[#525252]">{outletAddress}</p>
            )}
            <p className="text-[#525252] font-mono mt-1">
              {selectedTxDetail.noNota}
            </p>
          </div>

          {/* Info Waktu & Kasir */}
          <div className="grid grid-cols-2 gap-2 text-[#525252] bg-[#F6F6F6] p-2.5 rounded-xl border border-[#E2E2E2]">
            <div>
              <span>Waktu:</span>{" "}
              <span className="font-semibold text-[#0A0A0A] block">
                {selectedTxDetail.waktu}
              </span>
            </div>
            <div>
              <span>Kasir:</span>{" "}
              <span className="font-semibold text-[#0A0A0A] block">
                {selectedTxDetail.kasir}
              </span>
            </div>
            <div>
              <span>Layanan:</span>{" "}
              <span className="font-semibold text-[#0A0A0A] block">
                {selectedTxDetail.tipePesanan}
              </span>
            </div>
            <div>
              <span>Bayar:</span>{" "}
              <span className="font-semibold text-[#0066FF] block">
                {selectedTxDetail.metodePembayaran}
              </span>
            </div>
          </div>

          {/* List Items */}
          <div className="space-y-2 py-2">
            <div className="font-bold text-[#0A0A0A] border-b pb-1">
              Daftar Menu:
            </div>
            {selectedTxDetail.items.length === 0 ? (
              <p className="text-[#525252]">
                Rincian item tidak tersedia untuk transaksi ini.
              </p>
            ) : (
              selectedTxDetail.items.map((item, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center text-xs"
                >
                  <div>
                    <div className="font-medium text-[#0A0A0A]">
                      {item.namaItem}
                    </div>
                    <div className="text-[10px] text-[#525252]">
                      {item.jumlah} x Rp{" "}
                      {item.hargaSatuan.toLocaleString("id-ID")}
                    </div>
                  </div>
                  <div className="font-semibold text-[#0A0A0A]">
                    Rp {item.totalHarga.toLocaleString("id-ID")}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Kalkulasi Rincian Pembayaran */}
          <div className="border-t border-dashed border-[#E2E2E2] pt-3 space-y-1.5">
            <div className="flex justify-between text-[#525252]">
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
            <div className="flex justify-between text-[#525252]">
              <span>Pajak</span>
              <span>Rp {selectedTxDetail.pajak.toLocaleString("id-ID")}</span>
            </div>
            <div className="flex justify-between text-[#0A0A0A] font-extrabold text-sm pt-2 border-t border-[#E2E2E2]">
              <span>TOTAL BAYAR</span>
              <span className="text-[#1D7F0E]">
                Rp {selectedTxDetail.totalBayar.toLocaleString("id-ID")}
              </span>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
};
