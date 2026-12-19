import React from "react";
import {
  DatePicker,
  Form,
  Input,
  InputNumber,
  Select,
  Tag,
} from "antd";
import {
  KATEGORI_OPTIONS,
  rupiah,
} from "@/features/pengeluaran/data/constants";

interface AiVerifyFormFieldsProps {
  calcTotal: number;
}

export const AiVerifyFormFields: React.FC<AiVerifyFormFieldsProps> = ({
  calcTotal,
}) => {
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Form.Item
          name="tanggal"
          label={
            <span className="text-xs font-bold text-[#1E293B] flex items-center gap-1">
              Tanggal Transaksi{" "}
              <Tag color="blue" className="text-[9px] m-0">
                Auto-fill
              </Tag>
            </span>
          }
          rules={[{ required: true, message: "Wajib diisi" }]}
        >
          <DatePicker className="w-full" format="DD MMMM YYYY" />
        </Form.Item>

        <Form.Item
          name="kategori"
          label={
            <span className="text-xs font-bold text-[#1E293B] flex items-center gap-1">
              Kategori{" "}
              <Tag color="purple" className="text-[9px] m-0">
                AI Suggest
              </Tag>
            </span>
          }
          rules={[{ required: true, message: "Wajib dipilih" }]}
        >
          <Select placeholder="Pilih kategori">
            {KATEGORI_OPTIONS.map((k) => (
              <Select.Option key={k} value={k}>
                {k}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
      </div>

      <Form.Item
        name="namaBarang"
        label={
          <span className="text-xs font-bold text-[#1E293B] flex items-center gap-1">
            Nama Barang / Deskripsi Pengeluaran{" "}
            <Tag color="blue" className="text-[9px] m-0">
              Auto-fill
            </Tag>
          </span>
        }
        rules={[{ required: true, message: "Wajib diisi" }]}
      >
        <Input placeholder="Nama item struk..." />
      </Form.Item>

      <div className="grid grid-cols-3 gap-2">
        <Form.Item
          name="jumlah"
          label={<span className="text-xs font-bold text-[#1E293B]">Qty</span>}
          rules={[{ required: true, message: "Wajib" }]}
        >
          <InputNumber className="w-full" min={1} />
        </Form.Item>
        <Form.Item
          name="satuan"
          label={
            <span className="text-xs font-bold text-[#1E293B]">Satuan</span>
          }
          rules={[{ required: true, message: "Wajib" }]}
        >
          <Input placeholder="kg / pcs..." />
        </Form.Item>
        <Form.Item
          name="hargaSatuan"
          label={
            <span className="text-xs font-bold text-[#1E293B]">
              Harga Satuan
            </span>
          }
          rules={[{ required: true, message: "Wajib" }]}
        >
          <InputNumber className="w-full" prefix="Rp" min={0} />
        </Form.Item>
      </div>

      <div className="bg-[#EFF6FF] border border-[#BFDBFE] p-3 rounded-xl mb-3 flex items-center justify-between">
        <div>
          <p className="text-[11px] text-[#1E40AF] font-bold">
            Total Pembayaran Terverifikasi:
          </p>
          <p className="text-[10px] text-[#60A5FA]">
            Dihitung otomatis: Qty × Harga Satuan
          </p>
        </div>
        <span className="text-lg font-black text-[#1D4ED8]">
          {rupiah(calcTotal)}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Form.Item
          name="pemasok"
          label={
            <span className="text-xs font-bold text-[#1E293B] flex items-center gap-1">
              Nama Toko / Pemasok{" "}
              <Tag color="blue" className="text-[9px] m-0">
                Auto-fill
              </Tag>
            </span>
          }
        >
          <Input placeholder="Nama toko di nota..." />
        </Form.Item>

        <Form.Item
          name="metodeBayar"
          label={
            <span className="text-xs font-bold text-[#1E293B]">
              Metode Pembayaran
            </span>
          }
          rules={[{ required: true }]}
        >
          <Select>
            <Select.Option value="Tunai">💵 Tunai</Select.Option>
            <Select.Option value="Transfer Bank">🏦 Transfer Bank</Select.Option>
            <Select.Option value="QRIS">📱 QRIS</Select.Option>
            <Select.Option value="Kartu Debit">💳 Kartu Debit</Select.Option>
          </Select>
        </Form.Item>
      </div>

      <Form.Item
        name="catatan"
        label={
          <span className="text-xs font-bold text-[#1E293B]">
            Catatan Bukti AI
          </span>
        }
      >
        <Input.TextArea rows={2} />
      </Form.Item>
    </>
  );
};
