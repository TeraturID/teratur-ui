import React from "react";
import { Button, Form, Input, Modal, type FormInstance } from "antd";
import { Eye, EyeOff, Lock, Save, X } from "lucide-react";

interface ChangePasswordModalProps {
  open: boolean;
  form: FormInstance;
  showOldPass: boolean;
  showNewPass: boolean;
  onToggleOldPass: (value: boolean) => void;
  onToggleNewPass: (value: boolean) => void;
  onClose: () => void;
  onSave: () => void;
}

export const ChangePasswordModal: React.FC<ChangePasswordModalProps> = ({
  open,
  form,
  showOldPass,
  showNewPass,
  onToggleOldPass,
  onToggleNewPass,
  onClose,
  onSave,
}) => (
  <Modal
    title={
      <div className="flex items-center gap-2">
        <Lock className="w-4 h-4 text-[#2E7D32]" /> Ganti Password
      </div>
    }
    open={open}
    onCancel={onClose}
    footer={null}
    destroyOnClose
  >
    <Form form={form} layout="vertical" onFinish={onSave} className="mt-4">
      <Form.Item
        name="oldPassword"
        label="Password Lama"
        rules={[{ required: true, message: "Masukkan password lama" }]}
      >
        <Input.Password
          prefix={<Lock className="w-4 h-4 text-[#94A3B8]" />}
          placeholder="Password saat ini"
          iconRender={(visible) =>
            visible ? (
              <Eye
                className="w-4 h-4 cursor-pointer"
                onClick={() => onToggleOldPass(!showOldPass)}
              />
            ) : (
              <EyeOff
                className="w-4 h-4 cursor-pointer"
                onClick={() => onToggleOldPass(!showOldPass)}
              />
            )
          }
        />
      </Form.Item>
      <Form.Item
        name="newPassword"
        label="Password Baru"
        rules={[{ required: true, min: 8, message: "Minimal 8 karakter" }]}
      >
        <Input.Password
          prefix={<Lock className="w-4 h-4 text-[#94A3B8]" />}
          placeholder="Minimal 8 karakter"
          iconRender={(visible) =>
            visible ? (
              <Eye
                className="w-4 h-4 cursor-pointer"
                onClick={() => onToggleNewPass(!showNewPass)}
              />
            ) : (
              <EyeOff
                className="w-4 h-4 cursor-pointer"
                onClick={() => onToggleNewPass(!showNewPass)}
              />
            )
          }
        />
      </Form.Item>
      <Form.Item
        name="confirmPassword"
        label="Konfirmasi Password Baru"
        dependencies={["newPassword"]}
        rules={[
          { required: true, message: "Wajib diisi" },
          ({ getFieldValue }) => ({
            validator(_, value) {
              if (!value || getFieldValue("newPassword") === value) {
                return Promise.resolve();
              }
              return Promise.reject(new Error("Password tidak cocok!"));
            },
          }),
        ]}
      >
        <Input.Password
          prefix={<Lock className="w-4 h-4 text-[#94A3B8]" />}
          placeholder="Ulangi password baru"
        />
      </Form.Item>
      <div className="bg-[#E8F5E9] border border-[#84C163]/40 rounded-xl p-3 mb-4">
        <p className="text-xs text-[#2E7D32] font-medium">
          💡 Tips password kuat: minimal 8 karakter, kombinasi huruf besar,
          kecil, angka, dan simbol.
        </p>
      </div>
      <div className="flex justify-end gap-2">
        <Button onClick={onClose}>
          <X className="w-4 h-4" /> Batal
        </Button>
        <Button
          type="primary"
          htmlType="submit"
          style={{ backgroundColor: "#2E7D32", borderColor: "#2E7D32" }}
        >
          <Save className="w-4 h-4" /> Perbarui Password
        </Button>
      </div>
    </Form>
  </Modal>
);
