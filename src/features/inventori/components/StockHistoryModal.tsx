import React from "react";
import { Modal } from "antd";
import { History } from "lucide-react";
import { StockHistoryContent } from "@/features/inventori/components/StockHistoryContent";
import type { InventoryItem } from "@/features/inventori/types";

interface StockHistoryModalProps {
  open: boolean;
  historyItem: InventoryItem | null;
  onClose: () => void;
}

export const StockHistoryModal: React.FC<StockHistoryModalProps> = ({
  open,
  historyItem,
  onClose,
}) => {
  return (
    <Modal
      title={
        <div className="flex items-center gap-2">
          <History className="w-5 h-5 text-[#84C163]" />
          <span>Riwayat Mutasi Stok: {historyItem?.namaBarang}</span>
        </div>
      }
      open={open}
      onCancel={onClose}
      footer={null}
      width={720}
    >
      {historyItem && (
        <StockHistoryContent historyItem={historyItem} onClose={onClose} />
      )}
    </Modal>
  );
};
