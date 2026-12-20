import React from "react";
import { Button, Form, Input, InputNumber, Modal, Select, type FormInstance } from "antd";
import type {
  InventoryItem,
  StockAdjustmentFormValues,
} from "@/features/inventori/types";

interface StockAdjustmentModalProps {
  open: boolean;
  form: FormInstance<StockAdjustmentFormValues>;
  displayInventory: InventoryItem[];
  isCreatingAdjustment: boolean;
  onClose: () => void;
  onFinish: (values: StockAdjustmentFormValues) => void;
}

export const StockAdjustmentModal: React.FC<StockAdjustmentModalProps> = ({
  open,
  form,
  displayInventory,
  isCreatingAdjustment,
  onClose,
  onFinish,
}) => {
  return (
    <Modal
      title="Penyesuaian (Adjustment) Stok"
      open={open}
      onCancel={onClose}
      footer={null}
      destroyOnClose
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        className="mt-4"
      >
        <Form.Item
          name="sku"
          label="Pilih Barang Inventaris"
          rules={[{ required: true, message: "Wajib dipilih" }]}
        >
          <Select placeholder="Pilih Item">
            {displayInventory.map((item) => (
              <Select.Option key={item.sku} value={item.sku}>
                {item.sku} - {item.namaBarang} (Stok Saat Ini: {item.stokFisik}{" "}
                {item.satuan})
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item
          name="jenis"
          label="Jenis Transaksi Stok"
          rules={[{ required: true, message: "Wajib dipilih" }]}
        >
          <Select placeholder="Pilih Jenis">
            <Select.Option value="MASUK">
              Stok Masuk (Pembelian / Restock)
            </Select.Option>
            <Select.Option value="KELUAR">
              Stok Keluar (Rusak / Kadaluarsa / Adjustment)
            </Select.Option>
          </Select>
        </Form.Item>
        <Form.Item
          name="jumlah"
          label="Jumlah (Qty)"
          rules={[{ required: true, message: "Wajib diisi" }]}
        >
          <InputNumber
            className="w-full"
            min={1}
            placeholder="Masukkan jumlah qty"
          />
        </Form.Item>
        <Form.Item name="catatan" label="Catatan / Alasan">
          <Input.TextArea
            placeholder="Contoh: Restock dari Supplier PT Greenfield"
            rows={3}
          />
        </Form.Item>
        <div className="flex justify-end gap-2 mt-6">
          <Button onClick={onClose}>Batal</Button>
          <Button
            type="primary"
            htmlType="submit"
            loading={isCreatingAdjustment}
            style={{ backgroundColor: "#0066FF", borderColor: "#0066FF" }}
          >
            Simpan Adjustment
          </Button>
        </div>
      </Form>
    </Modal>
  );
};
