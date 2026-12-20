import React from "react";
import { Button, Form, Input, Modal, type FormInstance } from "antd";
import { Mail, MessageSquare, Send } from "lucide-react";
import type { TicketFormValues } from "@/features/help-center/hooks/useHelpCenter";

interface TicketModalProps {
  open: boolean;
  ticketForm: FormInstance<TicketFormValues>;
  onClose: () => void;
  onSubmit: (values: TicketFormValues) => void;
}

export const TicketModal: React.FC<TicketModalProps> = ({
  open,
  ticketForm,
  onClose,
  onSubmit,
}) => {
  return (
    <Modal
      title={
        <div className="flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-[#0066FF]" /> Ajukan Tiket
          Bantuan CS
        </div>
      }
      open={open}
      onCancel={onClose}
      footer={null}
      destroyOnClose
    >
      <div className="mt-4 mb-4 flex items-start gap-2 rounded-xl border border-[#EBF3FF] bg-[#EBF3FF]/50 p-3 text-[11px] text-[#0052CC]">
        <Mail className="w-4 h-4 shrink-0 mt-0.5" />
        <span>
          Formulir ini akan membuka aplikasi email Anda dan mengirim tiket ke
          support@teratur.id.
        </span>
      </div>

      <Form
        form={ticketForm}
        layout="vertical"
        onFinish={onSubmit}
        className="mt-2"
      >
        <Form.Item
          name="subjek"
          label="Subjek Masalah / Kendala"
          rules={[{ required: true, message: "Wajib diisi" }]}
        >
          <Input placeholder="Contoh: Kode QRIS tidak muncul di kasir" />
        </Form.Item>

        <Form.Item
          name="kategori"
          label="Kategori Fitur"
          rules={[{ required: true, message: "Wajib dipilih" }]}
        >
          <select className="w-full p-2 text-xs border border-[#E2E2E2] rounded-lg">
            <option value="Kasir & Transaksi">Kasir & Transaksi POS</option>
            <option value="Persediaan & Opname">Persediaan & Opname</option>
            <option value="Laporan & Keuangan">Laporan & Keuangan</option>
            <option value="Akun & Integrasi">Akun & Integrasi</option>
          </select>
        </Form.Item>

        <Form.Item
          name="pesan"
          label="Detail Kendala"
          rules={[{ required: true, message: "Wajib diisi" }]}
        >
          <Input.TextArea
            rows={4}
            placeholder="Jelaskan secara rinci kendala yang Anda alami di aplikasi..."
          />
        </Form.Item>

        <div className="flex justify-end gap-2 mt-4">
          <Button onClick={onClose}>Batal</Button>
          <Button
            type="primary"
            htmlType="submit"
            icon={<Send className="w-4 h-4" />}
            style={{ backgroundColor: "#0066FF", borderColor: "#0066FF" }}
          >
            Buka Email & Kirim Tiket
          </Button>
        </div>
      </Form>
    </Modal>
  );
};
