import type { StaffRole as ApiStaffRole } from "@/shared/types/api";
import type {
  HandoverForm,
  NewStaffForm,
  ShiftLog,
  Staff,
  StaffRole,
} from "@/features/karyawan/types";

export const INITIAL_STAFFS: Staff[] = [
  {
    id: "STF-001",
    name: "Rian Pratama",
    role: "Store Manager",
    phone: "081298765432",
    email: "rian.pratama@teratur.id",
    status: "Full-Time",
    joinedDate: "10 Jan 2023",
    baseSalary: 4500000,
    allowance: 1000000,
    currentShift: "Shift Pagi (07:00 - 15:00)",
    totalSalesHandled: 42500000,
    totalTrx: 480,
    ratingScore: 4.9,
  },
  {
    id: "STF-002",
    name: "Bayu Wicaksono",
    role: "Head Barista",
    phone: "081345678901",
    email: "bayu.w@teratur.id",
    status: "Full-Time",
    joinedDate: "15 Mar 2023",
    baseSalary: 3800000,
    allowance: 750000,
    currentShift: "Shift Pagi (07:00 - 15:00)",
    totalSalesHandled: 36200000,
    totalTrx: 410,
    ratingScore: 4.8,
  },
  {
    id: "STF-003",
    name: "Salsabila Putri",
    role: "Kasir",
    phone: "085712345678",
    email: "salsa.putri@teratur.id",
    status: "Full-Time",
    joinedDate: "01 Jun 2023",
    baseSalary: 3200000,
    allowance: 500000,
    currentShift: "Shift Malam (15:00 - 23:00)",
    totalSalesHandled: 39800000,
    totalTrx: 465,
    ratingScore: 4.9,
  },
  {
    id: "STF-004",
    name: "Aditya Nugraha",
    role: "Barista",
    phone: "089677889900",
    email: "aditya.n@gmail.com",
    status: "Part-Time",
    joinedDate: "10 Agu 2023",
    baseSalary: 2100000,
    allowance: 300000,
    currentShift: "Shift Malam (15:00 - 23:00)",
    totalSalesHandled: 21400000,
    totalTrx: 260,
    ratingScore: 4.7,
  },
  {
    id: "STF-005",
    name: "Dewi Lestari",
    role: "Kitchen / Cook",
    phone: "082199887711",
    email: "dewi.lestari@gmail.com",
    status: "Full-Time",
    joinedDate: "20 Mei 2023",
    baseSalary: 3400000,
    allowance: 600000,
    currentShift: "Shift Pagi (07:00 - 15:00)",
    totalSalesHandled: 18500000,
    totalTrx: 210,
    ratingScore: 4.8,
  },
];

export const INITIAL_SHIFT_LOGS: ShiftLog[] = [
  {
    id: "SHF-20240825-01",
    date: "Hari ini (25 Agu 2024)",
    shiftName: "Shift Pagi",
    cashierName: "Rian Pratama",
    startingCash: 500000,
    cashSales: 1480000,
    qrisSales: 3250000,
    actualPhysicalCash: 1980000,
    difference: 0,
    notes:
      "Stok fresh milk tinggal 6 liter, sudah dicatat di peringatan Just-In-Time.",
    status: "Sedang Berjalan",
  },
  {
    id: "SHF-20240824-02",
    date: "Kemarin (24 Agu 2024)",
    shiftName: "Shift Malam",
    cashierName: "Salsabila Putri",
    startingCash: 500000,
    cashSales: 2150000,
    qrisSales: 4800000,
    actualPhysicalCash: 2650000,
    difference: 0,
    notes:
      "Closing malam selesai lancar, sampah dan sisa pastry sudah di-opname.",
    status: "Selesai & Seimbang",
  },
  {
    id: "SHF-20240824-01",
    date: "Kemarin (24 Agu 2024)",
    shiftName: "Shift Pagi",
    cashierName: "Rian Pratama",
    startingCash: 500000,
    cashSales: 1620000,
    qrisSales: 3450000,
    actualPhysicalCash: 2120000,
    difference: 0,
    notes: "Serah terima uang laci kas ke Salsa tepat.",
    status: "Selesai & Seimbang",
  },
];

export const DAYS_OF_WEEK = [
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
  "Minggu",
];

export const API_ROLE_MAP: Record<StaffRole, ApiStaffRole> = {
  "Store Manager": "store_manager",
  "Head Barista": "head_barista",
  Barista: "barista",
  Kasir: "cashier",
  "Kitchen / Cook": "cook",
  "Helper / Server": "helper",
};

export const UI_ROLE_MAP: Record<string, StaffRole> = {
  store_manager: "Store Manager",
  head_barista: "Head Barista",
  barista: "Barista",
  cashier: "Kasir",
  cook: "Kitchen / Cook",
  helper: "Helper / Server",
};

export const ROLE_FILTERS = [
  "all",
  "Store Manager",
  "Head Barista",
  "Barista",
  "Kasir",
  "Kitchen / Cook",
];

export const INITIAL_NEW_STAFF: NewStaffForm = {
  name: "",
  role: "Barista",
  phone: "",
  email: "",
  status: "Full-Time",
  baseSalary: 3000000,
  allowance: 500000,
  currentShift: "Shift Pagi (07:00 - 15:00)",
};

export const INITIAL_HANDOVER_FORM: HandoverForm = {
  cashierName: "Rian Pratama",
  shiftName: "Shift Pagi",
  startingCash: 500000,
  physicalCashCount: 1980000,
  notes: "",
};
