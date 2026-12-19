import React from "react";
import { Modal, Form, Input, InputNumber, Button, type FormInstance } from "antd";
import type { WarehouseFormValues } from "@/features/master-data/types";

interface WarehouseEditModalProps {
  open: boolean;
  form: FormInstance<WarehouseFormValues>;
  onCancel: () => void;
  onFinish: (values: WarehouseFormValues) => void;
}

export const WarehouseEditModal: React.FC<WarehouseEditModalProps> = ({
  open,
  form,
  onCancel,
  onFinish,
}) => {
  return (
    <Modal
      title="Edit Data Gudang"
      open={open}
      onCancel={onCancel}
      footer={null}
    >
      <Form form={form} layout="vertical" onFinish={onFinish} className="mt-4">
        <Form.Item name="name" label="Nama Gudang / Lokasi Simpan" rules={[{ required: true, message: "Wajib diisi" }]}>
          <Input />
        </Form.Item>
        <div className="grid grid-cols-2 gap-3">
          <Form.Item name="code" label="Kode Gudang">
            <Input />
          </Form.Item>
          <Form.Item name="picName" label="PIC Penanggung Jawab">
            <Input />
          </Form.Item>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Form.Item name="location" label="Posisi / Letak Fisik">
            <Input />
          </Form.Item>
          <Form.Item name="temperature" label="Pengaturan Suhu">
            <Input />
          </Form.Item>
        </div>
        <Form.Item name="capacityUsedPercent" label="Kapasitas Terpakai (%)">
          <InputNumber min={0} max={100} className="w-full" />
        </Form.Item>
        <Form.Item name="notes" label="Catatan">
          <Input.TextArea rows={2} />
        </Form.Item>
        <div className="flex justify-end gap-2 pt-2">
          <Button onClick={onCancel}>Batal</Button>
          <Button type="primary" htmlType="submit" style={{ backgroundColor: "#337DBC", borderColor: "#337DBC" }}>
            Perbarui
          </Button>
        </div>
      </Form>
    </Modal>
  );
};
