import type { Shift, StaffMember } from "@/shared/types/api";
import { formatDate } from "@/shared/lib/date";
import { UI_ROLE_MAP } from "@/features/karyawan/utils/constants";
import type { ShiftLog, Staff } from "@/features/karyawan/types";

const formatJoined = (s: StaffMember) => {
  const raw = s.joinedOn || s.createdAt;
  if (!raw) return "Baru bergabung";
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return raw;
  return formatDate(parsed, "dd MMM yyyy");
};

export const mapApiStaff = (s: StaffMember): Staff => ({
  id: s.id,
  name: s.name,
  role: UI_ROLE_MAP[s.staffRole] || "Barista",
  phone: s.phone || "-",
  email: s.email || "-",
  status:
    s.employmentType === "part_time"
      ? "Part-Time"
      : s.employmentType === "contract"
        ? "Kontrak"
        : "Full-Time",
  joinedDate: formatJoined(s),
  baseSalary: Number(s.baseSalaryIdr) || 0,
  allowance: Number(s.allowanceIdr) || 0,
  outletName: s.outletName || "-",
  isActive: Boolean(s.isActive),
  totalSalesHandled: Number(s.totalSalesHandledIdr) || 0,
  totalTrx: Number(s.totalTrx) || 0,
});

const formatTime = (value?: string | null) => {
  if (!value) return "-";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return "-";
  return parsed.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const mapApiShift = (
  sh: Shift,
  staffs: Staff[] = [],
): ShiftLog => {
  const status =
    sh.status === "open"
      ? "Sedang Berjalan"
      : sh.status === "variance" || Number(sh.varianceIdr) !== 0
        ? "Selisih Kas"
        : "Selesai & Seimbang";
  const isOpen = sh.status === "open";
  const cashierName =
    sh.cashierStaffName ||
    staffs.find((s) => s.id === sh.staffId)?.name ||
    sh.openedByName ||
    "-";
  const startingCash = Number(sh.startingCashIdr) || 0;
  const cashSales = Number(sh.cashSalesIdr) || 0;
  const expectedCash = isOpen
    ? startingCash + cashSales
    : Number(sh.expectedCashIdr) || startingCash + cashSales;
  const actualPhysicalCash = isOpen
    ? null
    : (sh.actualPhysicalCashIdr ?? sh.endingCashIdr ?? null);
  const difference = isOpen ? null : (sh.varianceIdr ?? sh.differenceIdr ?? null);

  return {
    id: sh.id,
    date: formatDate(sh.openedAt, "dd MMM yyyy"),
    shiftName: sh.shiftName === "evening" ? "Shift Malam" : "Shift Pagi",
    cashierName,
    startingCash,
    cashSales,
    qrisSales: Number(sh.qrisSalesIdr) || 0,
    expectedCash,
    actualPhysicalCash:
      actualPhysicalCash === null ? null : Number(actualPhysicalCash),
    difference: difference === null ? null : Number(difference),
    notes: sh.notes || "-",
    status,
    openedTime: formatTime(sh.openedAt),
    closedTime: formatTime(sh.closedAt),
  };
};
