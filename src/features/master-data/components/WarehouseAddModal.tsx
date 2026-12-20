import React from "react";
import { Modal, Form, Input, Checkbox, Button, type FormInstance } from "antd";
import type { WarehouseFormValues } from "@/features/master-data/types";

interface WarehouseAddModalProps {
  open: boolean;
  form: FormInstance<WarehouseFormValues>;
  isSubmitting: boolean;
  onCancel: () => void;
  onFinish: (values: WarehouseFormValues) => void;
}

export const WarehouseAddModal: React.FC<WarehouseAddModalProps> = ({
  open,
  form,
  isSubmitting,
  onCancel,
  onFinish,
}) => {
  return (
    <Modal
      title="Tambah Lokasi Gudang Baru"
      open={open}
      onCancel={onCancel}
      footer={null}
    >
      <Form form={form} layout="vertical" onFinish={onFinish} className="mt-4">
        <Form.Item name="name" label="Nama Gudang / Lokasi Simpan" rules={[{ required: true, message: "Wajib diisi" }]}>
          <Input placeholder="Contoh: Gudang Bahan Baku Utama" />
        </Form.Item>
        <Form.Item name="code" label="Kode Gudang" rules={[{ required: true, message: "Wajib diisi" }]}>
          <Input placeholder="Contoh: GUD-01" />
        </Form.Item>
        <Form.Item name="isDefault" valuePropName="checked">
          <Checkbox>Jadikan gudang utama outlet</Checkbox>
        </Form.Item>
        <div className="flex justify-end gap-2 pt-2">
          <Button onClick={onCancel}>Batal</Button>
          <Button type="primary" htmlType="submit" loading={isSubmitting} style={{ backgroundColor: "#0066FF", borderColor: "#0066FF" }}>
            Simpan Gudang
          </Button>
        </div>
      </Form>
    </Modal>
  );
};
