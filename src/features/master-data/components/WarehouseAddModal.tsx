import React from "react";
import { Modal, Form, Input, InputNumber, Button, type FormInstance } from "antd";
import type { WarehouseFormValues } from "@/features/master-data/types";

interface WarehouseAddModalProps {
  open: boolean;
  form: FormInstance<WarehouseFormValues>;
  onCancel: () => void;
  onFinish: (values: WarehouseFormValues) => void;
}

export const WarehouseAddModal: React.FC<WarehouseAddModalProps> = ({
  open,
  form,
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
          <Input placeholder="Contoh: Chiller Susu & Olahan Bar Depan" />
        </Form.Item>
        <div className="grid grid-cols-2 gap-3">
          <Form.Item name="code" label="Kode Gudang" rules={[{ required: true, message: "Wajib diisi" }]}>
            <Input placeholder="Contoh: GUD-CHL-02" />
          </Form.Item>
          <Form.Item name="picName" label="PIC Penanggung Jawab" rules={[{ required: true, message: "Wajib diisi" }]}>
            <Input placeholder="Contoh: Bayu Wicaksono" />
          </Form.Item>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Form.Item name="location" label="Posisi / Letak Fisik">
            <Input placeholder="Contoh: Lantai 1 Meja Bar" />
          </Form.Item>
          <Form.Item name="temperature" label="Pengaturan Suhu">
            <Input placeholder="Contoh: 3°C - 5°C" />
          </Form.Item>
        </div>
        <Form.Item name="capacityUsedPercent" label="Estimasi Kapasitas Awal (%)">
          <InputNumber min={0} max={100} className="w-full" placeholder="30" />
        </Form.Item>
        <Form.Item name="notes" label="Catatan Jenis Barang yang Disimpan">
          <Input.TextArea placeholder="Daftar SKU atau ketentuan penyimpanan..." rows={2} />
        </Form.Item>
        <div className="flex justify-end gap-2 pt-2">
          <Button onClick={onCancel}>Batal</Button>
          <Button type="primary" htmlType="submit" style={{ backgroundColor: "#337DBC", borderColor: "#337DBC" }}>
            Simpan Gudang
          </Button>
        </div>
      </Form>
    </Modal>
  );
};
