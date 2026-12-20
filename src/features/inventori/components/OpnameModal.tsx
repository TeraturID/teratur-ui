import React from "react";
import { Button, Form, Input, InputNumber, Modal, Select, type FormInstance } from "antd";
import { ClipboardCheck } from "lucide-react";
import type { Ingredient } from "@/shared/types/api";
import type { OpnameFormValues } from "@/features/inventori/types";

interface OpnameModalProps {
  open: boolean;
  form: FormInstance<OpnameFormValues>;
  ingredients: Ingredient[];
  isSubmitting?: boolean;
  onClose: () => void;
  onSubmit: (values: OpnameFormValues) => void;
}

export const OpnameModal: React.FC<OpnameModalProps> = ({
  open,
  form,
  ingredients,
  isSubmitting = false,
  onClose,
  onSubmit,
}) => {
  const ingredientOptions = ingredients.map((ingredient) => ({
    value: ingredient.id,
    label: `${ingredient.name} (${ingredient.sku}) — stok sistem ${Number(ingredient.qtyOnHand) || 0} ${ingredient.uom}`,
  }));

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
          name="stokFisik"
          label="Stok Fisik Opname"
          rules={[{ required: true, message: "Wajib diisi" }]}
        >
          <InputNumber min={0} step={1} className="w-full" />
        </Form.Item>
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
            loading={isSubmitting}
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
