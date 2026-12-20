import React from "react";
import { Button, Form, Input, InputNumber, Modal, type FormInstance } from "antd";
import { ClipboardCheck } from "lucide-react";
import type { OpnameFormValues } from "@/features/inventori/types";

interface OpnameModalProps {
  open: boolean;
  form: FormInstance<OpnameFormValues>;
  onClose: () => void;
  onSubmit: (values: OpnameFormValues) => void;
}

export const OpnameModal: React.FC<OpnameModalProps> = ({
  open,
  form,
  onClose,
  onSubmit,
}) => {
  return (
    <Modal
      title={
        <div className="flex items-center gap-2">
          <ClipboardCheck className="w-4 h-4 text-[#1D7F0E]" /> Input Result
          Stock Opname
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
        <div className="grid grid-cols-2 gap-3">
          <Form.Item
            name="kodeBarang"
            label="Kode SKU"
            rules={[{ required: true }]}
          >
            <Input placeholder="BHN-001" />
          </Form.Item>
          <Form.Item
            name="namaBarang"
            label="Nama Barang"
            rules={[{ required: true }]}
          >
            <Input placeholder="Susu UHT 1L" />
          </Form.Item>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <Form.Item
            name="stokSistem"
            label="Stok Sistem"
            rules={[{ required: true }]}
          >
            <InputNumber min={0} className="w-full" />
          </Form.Item>
          <Form.Item
            name="stokFisik"
            label="Stok Fisik Opname"
            rules={[{ required: true }]}
          >
            <InputNumber min={0} className="w-full" />
          </Form.Item>
          <Form.Item
            name="satuan"
            label="Satuan"
            rules={[{ required: true }]}
          >
            <Input placeholder="karton" />
          </Form.Item>
        </div>
        <Form.Item name="keterangan" label="Keterangan / Alasan Selisih">
          <Input.TextArea
            placeholder="Alasan jika ada selisih stok fisik vs sistem..."
            rows={2}
          />
        </Form.Item>
        <div className="flex justify-end gap-2 mt-4">
          <Button onClick={onClose}>Batal</Button>
          <Button
            type="primary"
            htmlType="submit"
            style={{ backgroundColor: "#48C92B", borderColor: "#48C92B" }}
            className="!text-[#0A0A0A] hover:!bg-[#1D7F0E] hover:!border-[#1D7F0E] hover:!text-white"
          >
            Simpan Opname
          </Button>
        </div>
      </Form>
    </Modal>
  );
};
