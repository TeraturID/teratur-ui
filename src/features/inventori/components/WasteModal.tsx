import React from "react";
import { Button, Form, Input, InputNumber, Modal, Select, type FormInstance } from "antd";
import { Trash2 } from "lucide-react";
import type { WasteFormValues } from "@/features/inventori/types";

interface WasteModalProps {
  open: boolean;
  form: FormInstance<WasteFormValues>;
  onClose: () => void;
  onSubmit: (values: WasteFormValues) => void;
}

export const WasteModal: React.FC<WasteModalProps> = ({
  open,
  form,
  onClose,
  onSubmit,
}) => {
  return (
    <Modal
      title={
        <div className="flex items-center gap-2">
          <Trash2 className="w-4 h-4 text-[#DC2626]" /> Catat Barang Terbuang /
          Waste
        </div>
      }
      open={open}
      onCancel={onClose}
      footer={null}
      destroyOnClose
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={onSubmit}
        className="mt-4"
      >
        <Form.Item
          name="namaBarang"
          label="Nama Barang"
          rules={[{ required: true }]}
        >
          <Input placeholder="Contoh: Croissant Ready-to-Bake" />
        </Form.Item>
        <div className="grid grid-cols-2 gap-3">
          <Form.Item
            name="jumlah"
            label="Jumlah"
            rules={[{ required: true }]}
          >
            <InputNumber min={1} className="w-full" />
          </Form.Item>
          <Form.Item
            name="satuan"
            label="Satuan"
            rules={[{ required: true }]}
          >
            <Input placeholder="pcs / kg" />
          </Form.Item>
        </div>
        <Form.Item
          name="alasan"
          label="Alasan Waste"
          rules={[{ required: true }]}
        >
          <Select placeholder="Pilih alasan">
            <Select.Option value="Kadaluwarsa">Kadaluwarsa</Select.Option>
            <Select.Option value="Rusak / Pecah">Rusak / Pecah</Select.Option>
            <Select.Option value="Hasil Trial/Gagal">
              Hasil Trial / Gagal Produksi
            </Select.Option>
            <Select.Option value="Hilang">Hilang</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item
          name="kerugianRp"
          label="Estimasi Kerugian (Rp)"
          rules={[{ required: true }]}
        >
          <InputNumber
            min={0}
            className="w-full"
            formatter={(val) =>
              `Rp ${val}`.replace(/\B(?=(\d{3})+(?!\d))/g, ".")
            }
          />
        </Form.Item>
        <div className="flex justify-end gap-2 mt-4">
          <Button onClick={onClose}>Batal</Button>
          <Button type="primary" danger htmlType="submit">
            Simpan Records Waste
          </Button>
        </div>
      </Form>
    </Modal>
  );
};
