import React from "react";
import { Button, Form, Input, Modal, Select, type FormInstance } from "antd";
import { Mail, Phone, Save, User } from "lucide-react";
import type { UserProfile } from "@/features/profile/types";

interface EditUserModalProps {
  open: boolean;
  form: FormInstance;
  onClose: () => void;
  onSave: (values: UserProfile) => void | Promise<void>;
}

export const EditUserModal: React.FC<EditUserModalProps> = ({
  open,
  form,
  onClose,
  onSave,
}) => (
  <Modal
    title={
      <div className="flex items-center gap-2">
        <User className="w-4 h-4 text-[#337DBC]" /> Edit Informasi Akun
      </div>
    }
    open={open}
    onCancel={onClose}
    footer={null}
    destroyOnClose
  >
    <Form form={form} layout="vertical" onFinish={onSave} className="mt-4">
      <Form.Item
        name="namaLengkap"
        label="Nama Lengkap"
        rules={[{ required: true, message: "Wajib diisi" }]}
      >
        <Input
          prefix={<User className="w-4 h-4 text-[#94A3B8]" />}
          placeholder="Julian Firmansyah"
        />
      </Form.Item>
      <Form.Item
        name="jabatan"
        label="Jabatan / Peran"
        rules={[{ required: true, message: "Wajib dipilih" }]}
      >
        <Select placeholder="Pilih jabatan">
          <Select.Option value="Owner / Pemilik Usaha">
            Owner / Pemilik Usaha
          </Select.Option>
          <Select.Option value="Manajer Operasional">
            Manajer Operasional
          </Select.Option>
          <Select.Option value="Kasir">Kasir</Select.Option>
          <Select.Option value="Admin Gudang">Admin Gudang</Select.Option>
          <Select.Option value="Akuntan">Akuntan</Select.Option>
        </Select>
      </Form.Item>
      <Form.Item
        name="email"
        label="Alamat Email"
        rules={[{ required: true, type: "email", message: "Email tidak valid" }]}
      >
        <Input
          prefix={<Mail className="w-4 h-4 text-[#94A3B8]" />}
          placeholder="email@domain.com"
        />
      </Form.Item>
      <Form.Item
        name="noHP"
        label="No. Handphone"
        rules={[{ required: true, message: "Wajib diisi" }]}
      >
        <Input
          prefix={<Phone className="w-4 h-4 text-[#94A3B8]" />}
          placeholder="+62 812-xxxx-xxxx"
        />
      </Form.Item>
      <div className="flex justify-end gap-2 mt-4">
        <Button onClick={onClose}>Batal</Button>
        <Button
          type="primary"
          htmlType="submit"
          icon={<Save className="w-4 h-4" />}
          style={{ backgroundColor: "#337DBC", borderColor: "#337DBC" }}
        >
          Simpan Perubahan
        </Button>
      </div>
    </Form>
  </Modal>
);
