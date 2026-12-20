import React from "react";
import { Button, Form, InputNumber, Modal, Select, type FormInstance } from "antd";
import { Trash2 } from "lucide-react";
import type { Ingredient } from "@/shared/types/api";
import type { WasteFormValues } from "@/features/inventori/types";

interface WasteModalProps {
  open: boolean;
  form: FormInstance<WasteFormValues>;
  ingredients: Ingredient[];
  isSubmitting?: boolean;
  onClose: () => void;
  onSubmit: (values: WasteFormValues) => void;
}

export const WasteModal: React.FC<WasteModalProps> = ({
  open,
  form,
  ingredients,
  isSubmitting = false,
  onClose,
  onSubmit,
}) => {
  const ingredientOptions = ingredients.map((ingredient) => ({
    value: ingredient.id,
    label: `${ingredient.name} (${ingredient.sku}) — ${ingredient.uom}`,
  }));

  return (
    <Modal
      title={
        <div className="flex items-center gap-2">
          <Trash2 className="w-4 h-4 text-[#DC2626]" /> Catat Barang Terbuang /
          Waste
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
          name="ingredientId"
          label="Bahan Baku"
          rules={[{ required: true, message: "Pilih bahan baku" }]}
        >
          <Select
            placeholder="Pilih bahan baku"
            options={ingredientOptions}
            showSearch
            optionFilterProp="label"
          />
        </Form.Item>
        <Form.Item
          name="jumlah"
          label="Jumlah"
          rules={[{ required: true, message: "Wajib diisi" }]}
        >
          <InputNumber min={0.01} step={1} className="w-full" />
        </Form.Item>
        <Form.Item
          name="alasan"
          label="Alasan Waste"
          rules={[{ required: true, message: "Pilih alasan" }]}
        >
          <Select placeholder="Pilih alasan">
            <Select.Option value="Kadaluwarsa">Kadaluwarsa</Select.Option>
            <Select.Option value="Rusak / Pecah">Rusak / Pecah</Select.Option>
            <Select.Option value="Hasil Trial/Gagal">
              Hasil Trial / Gagal Produksi
            </Select.Option>
            <Select.Option value="Hilang">Hilang</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item
          name="kerugianRp"
          label="Estimasi Kerugian (Rp)"
          rules={[{ required: true, message: "Wajib diisi" }]}
        >
          <InputNumber
            min={0}
            className="w-full"
            formatter={(val) =>
              `Rp ${val}`.replace(/\B(?=(\d{3})+(?!\d))/g, ".")
            }
          />
        </Form.Item>
        <div className="flex justify-end gap-2 mt-4">
          <Button onClick={onClose}>Batal</Button>
          <Button type="primary" danger htmlType="submit" loading={isSubmitting}>
            Simpan Records Waste
          </Button>
        </div>
      </Form>
    </Modal>
  );
};
