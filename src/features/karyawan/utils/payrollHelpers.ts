import dayjs from "dayjs";
import type { PayrollStub } from "@/shared/types/api";
import type { Staff } from "@/features/karyawan/types";

export const formatPayrollPeriod = (start: string, end: string) => {
  const startLabel = dayjs(start).isValid()
    ? dayjs(start).format("DD MMM YYYY")
    : start;
  const endLabel = dayjs(end).isValid()
    ? dayjs(end).format("DD MMM YYYY")
    : end;
  return `${startLabel} - ${endLabel}`;
};

export const getCurrentMonthRange = () => {
  const today = dayjs();
  return {
    periodStart: today.startOf("month").format("YYYY-MM-DD"),
    periodEnd: today.endOf("month").format("YYYY-MM-DD"),
  };
};

export const getPayrollsForStaff = (
  payrolls: PayrollStub[],
  staff: Staff | null,
) => {
  if (!staff) return [];
  return payrolls.filter(
    (p) => p.staffId === staff.id || p.staffName === staff.name,
  );
};

export const getLatestPayrollForStaff = (
  payrolls: PayrollStub[],
  staff: Staff | null,
) => getPayrollsForStaff(payrolls, staff)[0] ?? null;

const escapeCsv = (value: string | number) => {
  const text = String(value ?? "");
  if (/[",\n]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
  return text;
};

export const buildPayrollCsv = (payrolls: PayrollStub[]) => {
  const header = [
    "Staf",
    "Periode Mulai",
    "Periode Selesai",
    "Gaji Pokok",
    "Bonus",
    "Potongan",
    "Total Bersih",
    "Catatan",
  ];
  const rows = payrolls.map((p) => [
    p.staffName || p.staffId,
    p.periodStart,
    p.periodEnd,
    p.baseSalaryIdr,
    p.bonusIdr,
    p.deductionsIdr,
    p.totalNetIdr,
    p.notes || "",
  ]);
  return [header, ...rows]
    .map((row) => row.map(escapeCsv).join(","))
    .join("\n");
};

export const downloadPayrollCsv = (payrolls: PayrollStub[]) => {
  const csv = `\uFEFF${buildPayrollCsv(payrolls)}`;
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `payroll-${dayjs().format("YYYY-MM-DD")}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
