import React from "react";
import {
  Button,
  DatePicker,
  Form,
  Input,
  InputNumber,
  Select,
} from "antd";
import dayjs from "dayjs";
import { KATEGORI_OPTIONS, rupiah } from "@/features/pengeluaran/data/constants";
import type { PengeluaranModalState } from "@/features/pengeluaran/hooks/usePengeluaranModal";
import type { PengeluaranFormValues } from "@/features/pengeluaran/types";

interface ManualExpenseFormProps {
  form: PengeluaranModalState["form"];
  calcTotal: number;
  isSaving?: boolean;
  onFinish: (values: PengeluaranFormValues) => void;
  onValuesChange: (
    changed: unknown,
    allValues: PengeluaranFormValues,
  ) => void;
  onCancel: () => void;
}

export const ManualExpenseForm: React.FC<ManualExpenseFormProps> = ({
  form,
  calcTotal,
  isSaving = false,
  onFinish,
  onValuesChange,
  onCancel,
}) => {
  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={onFinish}
      onValuesChange={onValuesChange}
      initialValues={{
        tanggal: dayjs(),
        statusBayar: "Lunas",
        metodeBayar: "Tunai",
        jumlah: 1,
      }}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Form.Item
          name="tanggal"
          label="Tanggal"
          rules={[{ required: true, message: "Wajib diisi" }]}
        >
          <DatePicker className="w-full" format="DD MMMM YYYY" />
        </Form.Item>
        <Form.Item
          name="kategori"
          label="Kategori Pengeluaran"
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
        label="Nama Barang / Jenis Biaya"
        rules={[{ required: true, message: "Wajib diisi" }]}
      >
        <Input placeholder="Contoh: Fresh Milk, Tagihan Listrik, Upah Barista..." />
      </Form.Item>

      <div className="grid grid-cols-3 gap-3">
        <Form.Item
          name="jumlah"
          label="Jumlah (Qty)"
          rules={[{ required: true, message: "Wajib diisi" }]}
        >
          <InputNumber className="w-full" min={1} placeholder="1" />
        </Form.Item>
        <Form.Item
          name="satuan"
          label="Satuan"
          rules={[{ required: true, message: "Wajib diisi" }]}
        >
          <Input placeholder="Liter / kg / pcs..." />
        </Form.Item>
        <Form.Item
          name="hargaSatuan"
          label="Harga per Satuan"
          rules={[{ required: true, message: "Wajib diisi" }]}
        >
          <InputNumber
            className="w-full"
            prefix="Rp"
            min={0}
            placeholder="18500"
          />
        </Form.Item>
      </div>

      <div className="bg-[#F6F6F6] border border-[#E2E2E2] p-3 rounded-xl mb-4 flex items-center justify-between">
        <span className="text-xs text-[#525252] font-bold">
          Total Kalkulasi Otomatis:
        </span>
        <span className="text-base font-black text-[#DC2626]">
          {rupiah(calcTotal)}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Form.Item name="pemasok" label="Nama Pemasok / Vendor">
          <Input placeholder="Contoh: PT Greenfield Indonesia" />
        </Form.Item>
        <Form.Item
          name="metodeBayar"
          label="Metode Pembayaran"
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
        name="statusBayar"
        label="Status Pembayaran"
        rules={[{ required: true }]}
      >
        <Select>
          <Select.Option value="Lunas">
            ✅ Lunas — Sudah dibayar
          </Select.Option>
          <Select.Option value="Belum Bayar">
            ⏳ Belum Bayar — Perlu dibayar segera
          </Select.Option>
          <Select.Option value="Kredit">
            📋 Kredit — Bayar secara cicilan
          </Select.Option>
        </Select>
      </Form.Item>

      <Form.Item name="catatan" label="Catatan Tambahan (Opsional)">
        <Input.TextArea
          placeholder="Contoh: Pembelian mingguan, nomor nota kasir..."
          rows={2}
        />
      </Form.Item>

      <div className="flex justify-end gap-2 mt-4 pt-3 border-t border-[#E2E2E2]">
        <Button onClick={onCancel} disabled={isSaving}>
          Batal
        </Button>
        <Button
          type="primary"
          htmlType="submit"
          loading={isSaving}
          style={{ backgroundColor: "#DC2626", borderColor: "#DC2626" }}
        >
          Simpan Pengeluaran
        </Button>
      </div>
    </Form>
  );
};
