import React from "react";
import { Modal, Form, Input, Button, type FormInstance } from "antd";
import type { SupplierFormValues } from "@/features/master-data/types";

interface SupplierAddModalProps {
  open: boolean;
  form: FormInstance<SupplierFormValues>;
  onCancel: () => void;
  onFinish: (values: SupplierFormValues) => void;
}

export const SupplierAddModal: React.FC<SupplierAddModalProps> = ({
  open,
  form,
  onCancel,
  onFinish,
}) => {
  return (
    <Modal
      title="Tambah Mitra Supplier Baru"
      open={open}
      onCancel={onCancel}
      footer={null}
    >
      <Form form={form} layout="vertical" onFinish={onFinish} className="mt-4">
        <Form.Item name="name" label="Nama Perusahaan / Supplier" rules={[{ required: true, message: "Wajib diisi" }]}>
          <Input placeholder="Contoh: PT Greenfield Dairy Indonesia" />
        </Form.Item>
        <div className="grid grid-cols-2 gap-3">
          <Form.Item name="phone" label="No. Telepon / WhatsApp">
            <Input placeholder="Contoh: 0812-3456-7890" />
          </Form.Item>
          <Form.Item name="email" label="Email Pemesanan">
            <Input placeholder="orders@vendor.com" />
          </Form.Item>
        </div>
        <Form.Item name="notes" label="Catatan Tambahan">
          <Input.TextArea placeholder="Minimal order, jadwal pengiriman, dll." rows={3} />
        </Form.Item>
        <div className="flex justify-end gap-2 pt-2">
          <Button onClick={onCancel}>Batal</Button>
          <Button type="primary" htmlType="submit" style={{ backgroundColor: "#0066FF", borderColor: "#0066FF" }}>
            Simpan Supplier
          </Button>
        </div>
      </Form>
    </Modal>
  );
};
