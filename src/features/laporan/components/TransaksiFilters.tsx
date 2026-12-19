import React from "react";
import { Input, Select } from "antd";
import { Search } from "lucide-react";

interface TransaksiFiltersProps {
  search: string;
  selectedMetode: string;
  selectedTipe: string;
  onSearchChange: (value: string) => void;
  onMetodeChange: (value: string) => void;
  onTipeChange: (value: string) => void;
}

export const TransaksiFilters: React.FC<TransaksiFiltersProps> = ({
  search,
  selectedMetode,
  selectedTipe,
  onSearchChange,
  onMetodeChange,
  onTipeChange,
}) => (
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
    <Input
      prefix={<Search className="w-4 h-4 text-[#94A3B8]" />}
      placeholder="Cari no nota, kasir, atau menu..."
      value={search}
      onChange={(e) => onSearchChange(e.target.value)}
      className="rounded-xl border-[#E9EDF3]"
      allowClear
    />

    <Select
      value={selectedMetode}
      onChange={(val) => onMetodeChange(val)}
      className="w-full rounded-xl"
      options={[
        { value: "All", label: "Semua Pembayaran" },
        { value: "QRIS", label: "📱 QRIS" },
        { value: "Tunai", label: "💵 Tunai" },
        { value: "Kartu Debit", label: "💳 Kartu Debit" },
        { value: "Transfer Bank", label: "🏦 Transfer Bank" },
      ]}
    />

    <Select
      value={selectedTipe}
      onChange={(val) => onTipeChange(val)}
      className="w-full rounded-xl"
      options={[
        { value: "All", label: "Semua Tipe Pesanan" },
        { value: "Dine In", label: "🍽️ Dine In (Makan di Tempat)" },
        { value: "Takeaway", label: "🛍️ Takeaway (Bawa Pulang)" },
        { value: "Delivery / Online", label: "🛵 Delivery / Online" },
      ]}
    />
  </div>
);
