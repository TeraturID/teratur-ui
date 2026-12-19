import React from "react";
import { Button, Checkbox, Form } from "antd";
import { ShieldCheck } from "lucide-react";
import { AiVerifyFormFields } from "@/features/pengeluaran/components/AiVerifyFormFields";
import type { PengeluaranModalState } from "@/features/pengeluaran/hooks/usePengeluaranModal";
import type { PengeluaranFormValues } from "@/features/pengeluaran/types";

interface AiVerifyFormProps {
  form: PengeluaranModalState["form"];
  calcTotal: number;
  isVerified: boolean;
  onVerifiedChange: (checked: boolean) => void;
  onFinish: (values: PengeluaranFormValues) => void;
  onValuesChange: (
    changed: unknown,
    allValues: PengeluaranFormValues,
  ) => void;
  onResetSelect: () => void;
}

export const AiVerifyForm: React.FC<AiVerifyFormProps> = ({
  form,
  calcTotal,
  isVerified,
  onVerifiedChange,
  onFinish,
  onValuesChange,
  onResetSelect,
}) => {
  return (
    <div className="md:col-span-7">
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        onValuesChange={onValuesChange}
      >
        <AiVerifyFormFields calcTotal={calcTotal} />

        <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-3 rounded-xl mb-4">
          <Checkbox
            checked={isVerified}
            onChange={(e) => onVerifiedChange(e.target.checked)}
            className="text-xs font-bold text-[#1E293B]"
          >
            Saya (Kasir / Pemilik Toko) telah memverifikasi bahwa angka di layar
            sesuai dengan nota belanja fisik.
          </Checkbox>
        </div>

        <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200">
          <Button onClick={onResetSelect}>Pilih Ulang Struk</Button>
          <Button
            type="primary"
            htmlType="submit"
            disabled={!isVerified}
            className="flex items-center gap-1.5"
            style={{
              backgroundColor: isVerified ? "#16A34A" : "#94A3B8",
              borderColor: isVerified ? "#16A34A" : "#94A3B8",
            }}
          >
            <ShieldCheck className="w-4 h-4" />
            Simpan Pengeluaran (Terverifikasi)
          </Button>
        </div>
      </Form>
    </div>
  );
};
