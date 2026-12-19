import { useEffect, useRef, useState } from "react";
import { Form, message } from "antd";
import dayjs from "dayjs";
import type { CreateExpensePayload } from "@/features/pengeluaran/hooks/useExpenses";
import { buildExpensePayload } from "@/features/pengeluaran/utils/mappers";
import { createUploadedReceiptPreset } from "@/features/pengeluaran/utils/uploadPreset";
import type {
  ActiveTab,
  DummyReceiptPreset,
  PengeluaranFormValues,
  PengeluaranItem,
  ScanStep,
} from "@/features/pengeluaran/types";

interface UsePengeluaranModalParams {
  createExpense: (payload: CreateExpensePayload) => Promise<unknown>;
}

const clearTimer = (timerRef: { current: number | null }) => {
  if (timerRef.current !== null) {
    window.clearTimeout(timerRef.current);
    timerRef.current = null;
  }
};

export const usePengeluaranModal = ({
  createExpense,
}: UsePengeluaranModalParams) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<ActiveTab>("manual");
  const [form] = Form.useForm();

  const [scanStep, setScanStep] = useState<ScanStep>("select");
  const [selectedReceipt, setSelectedReceipt] =
    useState<DummyReceiptPreset | null>(null);
  const [currentReceiptImage, setCurrentReceiptImage] = useState<string>("");
  const [customFileName, setCustomFileName] = useState<string>("");
  const [isVerified, setIsVerified] = useState<boolean>(true);
  const [calcTotal, setCalcTotal] = useState<number>(0);
  const [previewItem, setPreviewItem] = useState<PengeluaranItem | null>(null);
  const extractionTimerRef = useRef<number | null>(null);

  useEffect(() => () => clearTimer(extractionTimerRef), []);

  const handleOpenManual = () => {
    clearTimer(extractionTimerRef);
    setActiveTab("manual");
    form.resetFields();
    form.setFieldsValue({
      tanggal: dayjs(),
      statusBayar: "Lunas",
      metodeBayar: "Tunai",
      jumlah: 1,
      hargaSatuan: 0,
    });
    setCalcTotal(0);
    setIsModalOpen(true);
  };

  const handleOpenAiScan = () => {
    clearTimer(extractionTimerRef);
    setActiveTab("ai_scan");
    setScanStep("select");
    setSelectedReceipt(null);
    setCurrentReceiptImage("");
    setCustomFileName("");
    setIsVerified(true);
    form.resetFields();
    setIsModalOpen(true);
  };

  const triggerAiExtraction = (
    preset: DummyReceiptPreset,
    customImage?: string,
  ) => {
    setSelectedReceipt(preset);
    const imgUri = customImage || preset.svgDataUri;
    setCurrentReceiptImage(imgUri);
    setScanStep("scanning");

    clearTimer(extractionTimerRef);
    extractionTimerRef.current = window.setTimeout(() => {
      extractionTimerRef.current = null;
      setScanStep("verify");
      setIsVerified(true);

      form.setFieldsValue({
        tanggal: dayjs(preset.date),
        kategori: preset.category,
        namaBarang: preset.namaBarang,
        jumlah: preset.jumlah,
        satuan: preset.satuan,
        hargaSatuan: preset.hargaSatuan,
        pemasok: preset.merchant,
        metodeBayar: preset.metodeBayar,
        statusBayar: "Lunas",
        catatan: `[Ekstraksi AI Struk #${preset.receiptNumber}] Verifikasi kasir disetujui.`,
      });
      setCalcTotal(preset.jumlah * preset.hargaSatuan);
      message.success(
        "AI berhasil mengekstrak data struk! Silakan verifikasi angka di layar.",
      );
    }, 1200);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setCustomFileName(file.name);
    const reader = new FileReader();
    reader.onload = (event) => {
      const base64Url = event.target?.result as string;
      const dummyExtracted = createUploadedReceiptPreset(file.name, base64Url);
      triggerAiExtraction(dummyExtracted, base64Url);
    };
    reader.readAsDataURL(file);
  };

  const handleFormValuesChange = (
    _: unknown,
    allValues: PengeluaranFormValues,
  ) => {
    const qty = Number(allValues.jumlah) || 0;
    const price = Number(allValues.hargaSatuan) || 0;
    setCalcTotal(qty * price);
  };

  const handleFinish = async (values: PengeluaranFormValues) => {
    const isAi = activeTab === "ai_scan";
    try {
      await createExpense(
        buildExpensePayload(
          values,
          isAi,
          currentReceiptImage,
          selectedReceipt,
        ),
      );
      setIsModalOpen(false);
      form.resetFields();

      if (isAi) {
        message.success(
          "Pengeluaran hasil verifikasi AI & Kasir berhasil disimpan ke buku kas!",
        );
      } else {
        message.success("Catatan pengeluaran manual berhasil disimpan!");
      }
    } catch {
      message.error("Gagal menyimpan pengeluaran. Periksa koneksi server.");
    }
  };

  const closeModal = () => {
    clearTimer(extractionTimerRef);
    setIsModalOpen(false);
    form.resetFields();
    setScanStep("select");
  };

  return {
    isModalOpen,
    setIsModalOpen,
    activeTab,
    setActiveTab,
    form,
    scanStep,
    setScanStep,
    selectedReceipt,
    currentReceiptImage,
    customFileName,
    isVerified,
    setIsVerified,
    calcTotal,
    previewItem,
    setPreviewItem,
    handleOpenManual,
    handleOpenAiScan,
    triggerAiExtraction,
    handleFileUpload,
    handleFormValuesChange,
    handleFinish,
    closeModal,
  };
};

export type PengeluaranModalState = ReturnType<typeof usePengeluaranModal>;
