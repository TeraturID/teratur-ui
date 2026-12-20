import React from "react";
import { Button, Form, Input, Modal, Select, type FormInstance } from "antd";
import { Building2, MapPin, Phone, Save, Store } from "lucide-react";
import type { BisnisProfile } from "@/features/profile/types";

interface EditBusinessModalProps {
  open: boolean;
  form: FormInstance;
  onClose: () => void;
  onSave: (values: BisnisProfile) => void;
}

export const EditBusinessModal: React.FC<EditBusinessModalProps> = ({
  open,
  form,
  onClose,
  onSave,
}) => (
  <Modal
    title={
      <div className="flex items-center gap-2">
        <Building2 className="w-4 h-4 text-[#1D7F0E]" /> Edit Informasi Usaha
      </div>
    }
    open={open}
    onCancel={onClose}
    footer={null}
    destroyOnClose
    width={560}
  >
    <Form form={form} layout="vertical" onFinish={onSave} className="mt-4">
      <div className="grid grid-cols-2 gap-4">
        <Form.Item
          name="namaOutlet"
          label="Nama Outlet"
          rules={[{ required: true, message: "Wajib diisi" }]}
        >
          <Input prefix={<Store className="w-4 h-4 text-[#525252]" />} />
        </Form.Item>
        <Form.Item
          name="jenisUsaha"
          label="Jenis Usaha"
          rules={[{ required: true, message: "Wajib dipilih" }]}
        >
          <Select>
            <Select.Option value="Coffee Shop & Bakery">
              Coffee Shop & Bakery
            </Select.Option>
            <Select.Option value="Restoran">Restoran</Select.Option>
            <Select.Option value="Warung Makan">Warung Makan</Select.Option>
            <Select.Option value="Toko Retail">Toko Retail</Select.Option>
            <Select.Option value="Katering">Katering</Select.Option>
            <Select.Option value="Manufaktur Makanan">
              Manufaktur Makanan
            </Select.Option>
          </Select>
        </Form.Item>
      </div>
      <Form.Item
        name="alamat"
        label="Alamat Outlet"
        rules={[{ required: true, message: "Wajib diisi" }]}
      >
        <Input
          prefix={<MapPin className="w-4 h-4 text-[#525252]" />}
          placeholder="Jl. Sudirman No. 45, Blok B"
        />
      </Form.Item>
      <div className="grid grid-cols-2 gap-4">
        <Form.Item
          name="kota"
          label="Kota / Wilayah"
          rules={[{ required: true, message: "Wajib diisi" }]}
        >
          <Input placeholder="Jakarta Pusat" />
        </Form.Item>
        <Form.Item name="noTeleponOutlet" label="No. Telepon Outlet">
          <Input prefix={<Phone className="w-4 h-4 text-[#525252]" />} />
        </Form.Item>
      </div>
      <div className="flex justify-end gap-2 mt-4">
        <Button onClick={onClose}>Batal</Button>
        <Button
          type="primary"
          htmlType="submit"
          icon={<Save className="w-4 h-4" />}
          style={{ backgroundColor: "#48C92B", borderColor: "#48C92B" }}
          className="!text-[#0A0A0A] hover:!bg-[#1D7F0E] hover:!border-[#1D7F0E] hover:!text-white"
        >
          Simpan Perubahan
        </Button>
      </div>
    </Form>
  </Modal>
);
