// ─── STAFF, SHIFTS & PAYROLL ─────────────────────────────────────────────────

export type StaffRole =
  | 'store_manager'
  | 'head_barista'
  | 'barista'
  | 'cashier'
  | 'cook'
  | 'helper';

export type EmploymentType = 'full_time' | 'part_time' | 'contract';

export interface StaffMember {
  id: string;
  name: string;
  staffRole: StaffRole;
  employmentType: EmploymentType;
  phone?: string | null;
  email?: string | null;
  baseSalaryIdr?: number;
  allowanceIdr?: number;
  joinedOn?: string;
  isActive: boolean;
  outletName?: string | null;
  totalSalesHandledIdr?: number;
  totalTrx?: number;
  createdAt?: string;
}

export interface Shift {
  id: string;
  organizationId?: string;
  outletId?: string;
  staffId?: string | null;
  shiftName: 'morning' | 'evening';
  status: 'open' | 'closed' | 'balanced' | 'variance';
  startingCashIdr: number;
  cashSalesIdr?: number;
  qrisSalesIdr?: number;
  expectedCashIdr?: number;
  endingCashIdr?: number | null;
  actualPhysicalCashIdr?: number | null;
  varianceIdr?: number | null;
  differenceIdr?: number | null;
  notes?: string | null;
  openedByName?: string | null;
  cashierStaffName?: string | null;
  openedAt: string;
  closedAt?: string | null;
}

export interface PayrollStub {
  id: string;
  staffId: string;
  staffName?: string | null;
  staffRole?: string | null;
  periodStart: string;
  periodEnd: string;
  baseSalaryIdr: number;
  bonusIdr: number;
  deductionsIdr: number;
  totalNetIdr: number;
  notes?: string | null;
  createdAt?: string;
}
