import React from "react";
import { Modal, Form, Input, InputNumber, Select, Switch, type FormInstance } from "antd";
import type { ProductEditFormValues } from "@/features/produk/types";

interface ProductEditModalProps {
  open: boolean;
  form: FormInstance<ProductEditFormValues>;
  onCancel: () => void;
  onFinish: (values: ProductEditFormValues) => void;
}

export const ProductEditModal: React.FC<ProductEditModalProps> = ({
  open,
  form,
  onCancel,
  onFinish,
}) => {
  return (
    <Modal
      title="Edit Data Menu & Harga"
      open={open}
      onCancel={onCancel}
      footer={null}
    >
      <Form form={form} layout="vertical" onFinish={onFinish} className="mt-4">
        <Form.Item name="nama" label="Nama Menu" rules={[{ required: true, message: "Wajib diisi" }]}>
          <Input placeholder="Contoh: Es Kopi Susu Pandan" />
        </Form.Item>
        <Form.Item name="kategori" label="Kategori" rules={[{ required: true, message: "Wajib diisi" }]}>
          <Select>
            <Select.Option value="Coffee">Coffee</Select.Option>
            <Select.Option value="Non-Coffee">Non-Coffee</Select.Option>
            <Select.Option value="Pastry">Pastry</Select.Option>
            <Select.Option value="Ready to Drink">Ready to Drink</Select.Option>
            <Select.Option value="Food">Food / Makanan Utama</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item name="hargaJual" label="Harga Jual (Rp)" rules={[{ required: true, message: "Wajib diisi" }]}>
          <InputNumber className="w-full" min={0} step={500} />
        </Form.Item>
        <Form.Item name="status" label="Status Menu Aktif" valuePropName="checked">
          <Switch checkedChildren="Aktif" unCheckedChildren="Nonaktif" />
        </Form.Item>
        <div className="flex justify-end gap-2 mt-6">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-xs font-bold text-[#525252] hover:bg-[#F6F6F6] rounded-xl transition"
          >
            Batal
          </button>
          <button
            type="submit"
            className="px-5 py-2 text-xs font-bold text-[#0A0A0A] hover:text-white bg-[#48C92B] hover:bg-[#1D7F0E] rounded-xl shadow-sm transition"
          >
            Simpan Perubahan
          </button>
        </div>
      </Form>
    </Modal>
  );
};
