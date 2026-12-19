import type { Shift, StaffMember } from "@/shared/types/api";
import { UI_ROLE_MAP } from "@/features/karyawan/data/karyawanData";
import type { ShiftLog, Staff } from "@/features/karyawan/types";

export const mapApiStaff = (s: StaffMember): Staff => ({
  id: s.id,
  name: s.name,
  role: UI_ROLE_MAP[s.staffRole] || "Barista",
  phone: s.phone || "-",
  email:
    s.email || `${s.name.toLowerCase().replace(/\s+/g, ".")}@teratur.id`,
  status:
    s.employmentType === "part_time"
      ? "Part-Time"
      : s.employmentType === "contract"
        ? "Kontrak"
        : "Full-Time",
  joinedDate:
    s.joinedOn ||
    (s.createdAt
      ? new Date(s.createdAt).toLocaleDateString("id-ID", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      : "Baru bergabung"),
  baseSalary: Number(s.baseSalaryIdr) || 3000000,
  allowance: Number(s.allowanceIdr) || 500000,
  currentShift: "Shift Pagi (07:00 - 15:00)",
  totalSalesHandled: Number(s.totalSalesHandledIdr) || 0,
  totalTrx: Number(s.totalTrx) || 0,
  ratingScore: 5.0,
});

export const mapApiShift = (sh: Shift): ShiftLog => ({
  id: sh.id,
  date: new Date(sh.openedAt).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }),
  shiftName: sh.shiftName === "evening" ? "Shift Malam" : "Shift Pagi",
  cashierName: sh.cashierStaffName || sh.openedByName || "Kasir Teratur",
  startingCash: Number(sh.startingCashIdr) || 0,
  cashSales: Number(sh.cashSalesIdr) || 0,
  qrisSales: Number(sh.qrisSalesIdr) || 0,
  actualPhysicalCash:
    Number(sh.actualPhysicalCashIdr) || Number(sh.expectedCashIdr) || 0,
  difference: Number(sh.varianceIdr) || 0,
  notes: sh.notes || "Shift kasir tersimpan.",
  status:
    sh.status === "open"
      ? "Sedang Berjalan"
      : Number(sh.varianceIdr) === 0
        ? "Selesai & Seimbang"
        : "Selisih Kas",
});
