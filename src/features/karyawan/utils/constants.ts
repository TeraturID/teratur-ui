import type { StaffRole as ApiStaffRole } from "@/shared/types/api";
import type {
  NewStaffForm,
  ShiftForm,
  StaffRole,
} from "@/features/karyawan/types";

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

export const ROLE_FILTERS: string[] = [
  "all",
  "Store Manager",
  "Head Barista",
  "Barista",
  "Kasir",
  "Kitchen / Cook",
  "Helper / Server",
];

export const INITIAL_NEW_STAFF: NewStaffForm = {
  name: "",
  role: "Barista",
  phone: "",
  email: "",
  status: "Full-Time",
  baseSalary: 0,
};

export const INITIAL_SHIFT_FORM: ShiftForm = {
  shiftName: "morning",
  startingCash: 0,
  cashierStaffId: "",
  physicalCashCount: 0,
  notes: "",
};
