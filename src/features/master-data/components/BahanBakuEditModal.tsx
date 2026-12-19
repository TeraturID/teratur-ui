import React from "react";
import { Modal, Form, Input, Select, InputNumber, Button, type FormInstance } from "antd";
import type { BahanBakuFormValues } from "@/features/master-data/types";

interface BahanBakuEditModalProps {
  open: boolean;
  form: FormInstance<BahanBakuFormValues>;
  onCancel: () => void;
  onFinish: (values: BahanBakuFormValues) => void;
}

export const BahanBakuEditModal: React.FC<BahanBakuEditModalProps> = ({
  open,
  form,
  onCancel,
  onFinish,
}) => {
  return (
    <Modal
      title="Edit Data Bahan Baku"
      open={open}
      onCancel={onCancel}
      footer={null}
      destroyOnClose
    >
      <Form form={form} layout="vertical" onFinish={onFinish} className="mt-4">
        <div className="grid grid-cols-2 gap-4">
          <Form.Item name="sku" label="SKU / Kode Bahan" rules={[{ required: true, message: "Wajib diisi" }]}>
            <Input />
          </Form.Item>
          <Form.Item name="nama" label="Nama Bahan" rules={[{ required: true, message: "Wajib diisi" }]}>
            <Input />
          </Form.Item>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Form.Item name="kategori" label="Kategori" rules={[{ required: true, message: "Wajib dipilih" }]}>
            <Select>
              <Select.Option value="Susu & Olahan">Susu & Olahan</Select.Option>
              <Select.Option value="Biji Kopi">Biji Kopi</Select.Option>
              <Select.Option value="Sirup & Pemanis">Sirup & Pemanis</Select.Option>
              <Select.Option value="Kemasan">Kemasan</Select.Option>
              <Select.Option value="Bubuk Flavor">Bubuk Flavor</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="satuan" label="Satuan Ukur" rules={[{ required: true, message: "Wajib dipilih" }]}>
            <Select>
              <Select.Option value="ml">ml (Milliliter)</Select.Option>
              <Select.Option value="gram">gram (Gram)</Select.Option>
              <Select.Option value="kg">kg (Kilogram)</Select.Option>
              <Select.Option value="pcs">pcs (Pieces)</Select.Option>
            </Select>
          </Form.Item>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Form.Item name="hargaBeli" label="Harga Beli" rules={[{ required: true, message: "Wajib diisi" }]}>
            <InputNumber className="w-full" prefix="Rp" min={0} />
          </Form.Item>
          <Form.Item name="stokMinimal" label="Stok Minimal Alert" rules={[{ required: true, message: "Wajib diisi" }]}>
            <InputNumber className="w-full" min={0} />
          </Form.Item>
        </div>
        <Form.Item name="pemasok" label="Pemasok / Supplier">
          <Input />
        </Form.Item>
        <div className="flex justify-end gap-2 mt-6">
          <Button onClick={onCancel}>Batal</Button>
          <Button type="primary" htmlType="submit" style={{ backgroundColor: "#337DBC", borderColor: "#337DBC" }}>
            Perbarui Data
          </Button>
        </div>
      </Form>
    </Modal>
  );
};
