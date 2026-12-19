import React from "react";
import { Button, Form, Input, InputNumber, Modal, Select, type FormInstance } from "antd";
import { ArrowLeftRight } from "lucide-react";
import type { TransferFormValues } from "@/features/inventori/types";

interface TransferModalProps {
  open: boolean;
  form: FormInstance<TransferFormValues>;
  onClose: () => void;
  onSubmit: (values: TransferFormValues) => void;
}

export const TransferModal: React.FC<TransferModalProps> = ({
  open,
  form,
  onClose,
  onSubmit,
}) => {
  return (
    <Modal
      title={
        <div className="flex items-center gap-2">
          <ArrowLeftRight className="w-4 h-4 text-[#337DBC]" /> Transfer
          Persediaan Antar Gudang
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
          name="gudangAsal"
          label="Gudang / Outlet Asal"
          rules={[{ required: true, message: "Wajib diisi" }]}
        >
          <Select placeholder="Pilih gudang asal">
            <Select.Option value="Gudang Utama (Central)">
              Gudang Utama (Central)
            </Select.Option>
            <Select.Option value="Outlet Sudirman (Flagship)">
              Outlet Sudirman (Flagship)
            </Select.Option>
          </Select>
        </Form.Item>
        <Form.Item
          name="gudangTujuan"
          label="Gudang / Outlet Tujuan"
          rules={[{ required: true, message: "Wajib diisi" }]}
        >
          <Select placeholder="Pilih gudang tujuan">
            <Select.Option value="Outlet Sudirman (Flagship)">
              Outlet Sudirman (Flagship)
            </Select.Option>
            <Select.Option value="Outlet BSD Tangerang">
              Outlet BSD Tangerang
            </Select.Option>
            <Select.Option value="Outlet Bandung Juanda">
              Outlet Bandung Juanda
            </Select.Option>
          </Select>
        </Form.Item>
        <Form.Item
          name="namaBarang"
          label="Nama Barang / Bahan"
          rules={[{ required: true, message: "Wajib diisi" }]}
        >
          <Input placeholder="Contoh: Biji Kopi Arabika Gayo" />
        </Form.Item>
        <div className="grid grid-cols-2 gap-3">
          <Form.Item
            name="jumlah"
            label="Jumlah Transfer"
            rules={[{ required: true, message: "Wajib diisi" }]}
          >
            <InputNumber min={1} className="w-full" placeholder="10" />
          </Form.Item>
          <Form.Item
            name="satuan"
            label="Satuan"
            rules={[{ required: true, message: "Wajib diisi" }]}
          >
            <Select placeholder="Pilih satuan">
              <Select.Option value="kg">kg</Select.Option>
              <Select.Option value="pcs">pcs</Select.Option>
              <Select.Option value="karton">karton</Select.Option>
              <Select.Option value="botol">botol</Select.Option>
            </Select>
          </Form.Item>
        </div>
        <div className="flex justify-end gap-2 mt-4">
          <Button onClick={onClose}>Batal</Button>
          <Button
            type="primary"
            htmlType="submit"
            style={{ backgroundColor: "#337DBC", borderColor: "#337DBC" }}
          >
            Kirim Transfer
          </Button>
        </div>
      </Form>
    </Modal>
  );
};
