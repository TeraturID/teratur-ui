export type StaffRole =
  | "Store Manager"
  | "Head Barista"
  | "Barista"
  | "Kasir"
  | "Kitchen / Cook"
  | "Helper / Server";

export type StaffStatus = "Full-Time" | "Part-Time" | "Kontrak";

export interface Staff {
  id: string;
  name: string;
  role: StaffRole;
  phone: string;
  email: string;
  status: StaffStatus;
  joinedDate: string;
  baseSalary: number;
  allowance: number;
  outletName: string;
  isActive: boolean;
  totalSalesHandled: number;
  totalTrx: number;
}

export interface ShiftLog {
  id: string;
  date: string;
  shiftName: "Shift Pagi" | "Shift Malam";
  cashierName: string;
  startingCash: number;
  cashSales: number;
  qrisSales: number;
  expectedCash: number | null;
  actualPhysicalCash: number | null;
  difference: number | null;
  notes: string;
  status: "Selesai & Seimbang" | "Selisih Kas" | "Sedang Berjalan";
  openedTime: string;
  closedTime: string | null;
}

export type KaryawanTab =
  | "directory"
  | "shift"
  | "roster"
  | "performance"
  | "payroll";

export interface NewStaffForm {
  name: string;
  role: StaffRole;
  phone: string;
  email: string;
  status: StaffStatus;
  baseSalary: number;
}

export interface ShiftForm {
  shiftName: "morning" | "evening";
  startingCash: number;
  cashierStaffId: string;
  physicalCashCount: number;
  notes: string;
}

export interface PayrollForm {
  staffId: string;
  periodStart: string;
  periodEnd: string;
  baseSalaryIdr: number;
  bonusIdr: number;
  deductionsIdr: number;
  notes: string;
}
