import React from "react";
import { Modal, Form, Input, Button, type FormInstance } from "antd";
import type { SupplierFormValues } from "@/features/master-data/types";

interface SupplierEditModalProps {
  open: boolean;
  form: FormInstance<SupplierFormValues>;
  onCancel: () => void;
  onFinish: (values: SupplierFormValues) => void;
}

export const SupplierEditModal: React.FC<SupplierEditModalProps> = ({
  open,
  form,
  onCancel,
  onFinish,
}) => {
  return (
    <Modal
      title="Edit Data Mitra Supplier"
      open={open}
      onCancel={onCancel}
      footer={null}
    >
      <Form form={form} layout="vertical" onFinish={onFinish} className="mt-4">
        <Form.Item name="name" label="Nama Perusahaan / Supplier" rules={[{ required: true, message: "Wajib diisi" }]}>
          <Input />
        </Form.Item>
        <div className="grid grid-cols-2 gap-3">
          <Form.Item name="picName" label="Nama PIC / Sales">
            <Input />
          </Form.Item>
          <Form.Item name="category" label="Kategori Pasokan">
            <Input />
          </Form.Item>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Form.Item name="phone" label="No. Telepon / WhatsApp">
            <Input />
          </Form.Item>
          <Form.Item name="email" label="Email Pemesanan">
            <Input />
          </Form.Item>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Form.Item name="leadTimeDays" label="Lead Time Kirim (Hari)">
            <Input type="number" min={1} />
          </Form.Item>
          <Form.Item name="paymentTerms" label="Syarat Pembayaran (TOP)">
            <Input />
          </Form.Item>
        </div>
        <Form.Item name="address" label="Alamat Kantor / Gudang">
          <Input.TextArea rows={2} />
        </Form.Item>
        <Form.Item name="notes" label="Catatan Tambahan">
          <Input.TextArea rows={2} />
        </Form.Item>
        <div className="flex justify-end gap-2 pt-2">
          <Button onClick={onCancel}>Batal</Button>
          <Button type="primary" htmlType="submit" style={{ backgroundColor: "#0066FF", borderColor: "#0066FF" }}>
            Perbarui Data
          </Button>
        </div>
      </Form>
    </Modal>
  );
};
