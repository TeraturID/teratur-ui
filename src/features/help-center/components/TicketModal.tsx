import React from "react";
import { Button, Form, Input, Modal, type FormInstance } from "antd";
import { CheckCircle2, MessageSquare, Send } from "lucide-react";

interface TicketModalProps {
  open: boolean;
  isSubmitted: boolean;
  ticketForm: FormInstance;
  onClose: () => void;
  onSubmit: () => void;
}

export const TicketModal: React.FC<TicketModalProps> = ({
  open,
  isSubmitted,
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
      {isSubmitted ? (
        <div className="py-8 text-center space-y-3">
          <CheckCircle2 className="w-12 h-12 text-[#1D7F0E] mx-auto animate-bounce" />
          <h3 className="text-base font-extrabold text-[#0A0A0A]">
            Tiket Berhasil Terkirim!
          </h3>
          <p className="text-xs text-[#525252]">
            Tim Customer Support TERATUR akan menghubungi Anda via email dalam
            kurun waktu 1x24 jam.
          </p>
        </div>
      ) : (
        <Form
          form={ticketForm}
          layout="vertical"
          onFinish={onSubmit}
          className="mt-4"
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
              Kirim Tiket
            </Button>
          </div>
        </Form>
      )}
    </Modal>
  );
};
