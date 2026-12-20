import React from "react";
import { Button, Form, Input, InputNumber, Modal, Select, type FormInstance } from "antd";
import { ArrowLeftRight } from "lucide-react";
import type { Ingredient, Warehouse } from "@/shared/types/api";
import type { TransferFormValues } from "@/features/inventori/types";

type WarehouseOption = Warehouse & { outletName?: string };

interface TransferModalProps {
  open: boolean;
  form: FormInstance<TransferFormValues>;
  warehouses: WarehouseOption[];
  ingredients: Ingredient[];
  isSubmitting?: boolean;
  onClose: () => void;
  onSubmit: (values: TransferFormValues) => void;
}

export const TransferModal: React.FC<TransferModalProps> = ({
  open,
  form,
  warehouses,
  ingredients,
  isSubmitting = false,
  onClose,
  onSubmit,
}) => {
  const warehouseOptions = warehouses.map((warehouse) => ({
    value: warehouse.id,
    label: warehouse.outletName
      ? `${warehouse.name} — ${warehouse.outletName}`
      : warehouse.name,
  }));

  const ingredientOptions = ingredients.map((ingredient) => ({
    value: ingredient.id,
    label: `${ingredient.name} (${ingredient.sku}) — stok ${Number(ingredient.qtyOnHand) || 0} ${ingredient.uom}`,
  }));

  return (
    <Modal
      title={
        <div className="flex items-center gap-2">
          <ArrowLeftRight className="w-4 h-4 text-[#0066FF]" /> Transfer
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
          name="fromWarehouseId"
          label="Gudang / Outlet Asal"
          rules={[{ required: true, message: "Pilih gudang asal" }]}
        >
          <Select
            placeholder="Pilih gudang asal"
            options={warehouseOptions}
            showSearch
            optionFilterProp="label"
          />
        </Form.Item>
        <Form.Item
          name="toWarehouseId"
          label="Gudang / Outlet Tujuan"
          rules={[{ required: true, message: "Pilih gudang tujuan" }]}
        >
          <Select
            placeholder="Pilih gudang tujuan"
            options={warehouseOptions}
            showSearch
            optionFilterProp="label"
          />
        </Form.Item>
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
          label="Jumlah Transfer"
          rules={[{ required: true, message: "Wajib diisi" }]}
        >
          <InputNumber min={0.01} step={1} className="w-full" placeholder="10" />
        </Form.Item>
        <Form.Item name="catatan" label="Catatan (opsional)">
          <Input.TextArea rows={2} placeholder="Catatan transfer..." />
        </Form.Item>
        <div className="flex justify-end gap-2 mt-4">
          <Button onClick={onClose}>Batal</Button>
          <Button
            type="primary"
            htmlType="submit"
            loading={isSubmitting}
            style={{ backgroundColor: "#0066FF", borderColor: "#0066FF" }}
          >
            Kirim Transfer
          </Button>
        </div>
      </Form>
    </Modal>
  );
};
