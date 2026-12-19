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
  currentShift: string;
  totalSalesHandled: number;
  totalTrx: number;
  ratingScore: number;
}

export interface ShiftLog {
  id: string;
  date: string;
  shiftName: "Shift Pagi" | "Shift Malam";
  cashierName: string;
  startingCash: number;
  cashSales: number;
  qrisSales: number;
  actualPhysicalCash: number;
  difference: number;
  notes: string;
  status: "Selesai & Seimbang" | "Selisih Kas" | "Sedang Berjalan";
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
  allowance: number;
  currentShift: string;
}

export interface HandoverForm {
  cashierName: string;
  shiftName: "Shift Pagi" | "Shift Malam";
  startingCash: number;
  physicalCashCount: number;
  notes: string;
}
