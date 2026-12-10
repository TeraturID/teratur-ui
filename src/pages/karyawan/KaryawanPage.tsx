import React, { useState } from "react";
import {
  Users,
  UserPlus,
  Clock,
  Calendar,
  DollarSign,
  Award,
  Search,
  Filter,
  CheckCircle2,
  X,
  Printer,
  MessageSquare,
  Receipt,
  FileSpreadsheet,
} from "lucide-react";
import { toast } from "sonner";
import DashboardLayout from "../../layouts/dashboard/default";
import { useStaff } from "../../hooks/useStaff";
import { useShifts } from "../../hooks/useShifts";
import { usePayroll } from "../../hooks/usePayroll";
import type { StaffRole as ApiStaffRole, EmploymentType } from "../../types/api";

// ===================== TYPES =====================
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

const INITIAL_STAFFS: Staff[] = [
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

const INITIAL_SHIFT_LOGS: ShiftLog[] = [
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

const DAYS_OF_WEEK = [
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
  "Minggu",
];

const API_ROLE_MAP: Record<StaffRole, ApiStaffRole> = {
  "Store Manager": "store_manager",
  "Head Barista": "head_barista",
  "Barista": "barista",
  "Kasir": "cashier",
  "Kitchen / Cook": "cook",
  "Helper / Server": "helper",
};

const UI_ROLE_MAP: Record<string, StaffRole> = {
  store_manager: "Store Manager",
  head_barista: "Head Barista",
  barista: "Barista",
  cashier: "Kasir",
  cook: "Kitchen / Cook",
  helper: "Helper / Server",
};

const KaryawanContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    "directory" | "shift" | "roster" | "performance" | "payroll"
  >("directory");
  const [localStaffs, setLocalStaffs] = useState<Staff[]>(INITIAL_STAFFS);
  const [localShiftLogs, setLocalShiftLogs] = useState<ShiftLog[]>(INITIAL_SHIFT_LOGS);

  // Koneksi BE via useStaff, useShifts, usePayroll
  const { staff: beStaff, createStaff } = useStaff();
  const { shifts: beShifts } = useShifts();
  const { payrolls: _payrolls } = usePayroll();

  const staffs: Staff[] =
    beStaff && beStaff.length > 0
      ? beStaff.map((s) => ({
          id: s.id,
          name: s.name,
          role: UI_ROLE_MAP[s.staffRole] || "Barista",
          phone: s.phone || "-",
          email: s.email || `${s.name.toLowerCase().replace(/\s+/g, ".")}@teratur.id`,
          status: s.employmentType === "part_time" ? "Part-Time" : s.employmentType === "contract" ? "Kontrak" : "Full-Time",
          joinedDate: s.joinedOn || (s.createdAt ? new Date(s.createdAt).toLocaleDateString("id-ID", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }) : "Baru bergabung"),
          baseSalary: Number(s.baseSalaryIdr) || 3000000,
          allowance: Number(s.allowanceIdr) || 500000,
          currentShift: "Shift Pagi (07:00 - 15:00)",
          totalSalesHandled: Number(s.totalSalesHandledIdr) || 0,
          totalTrx: Number(s.totalTrx) || 0,
          ratingScore: 5.0,
        }))
      : localStaffs;

  const shiftLogs: ShiftLog[] =
    beShifts && beShifts.length > 0
      ? beShifts.map((sh) => ({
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
          actualPhysicalCash: Number(sh.actualPhysicalCashIdr) || Number(sh.expectedCashIdr) || 0,
          difference: Number(sh.varianceIdr) || 0,
          notes: sh.notes || "Shift kasir tersimpan.",
          status: sh.status === "open" ? "Sedang Berjalan" : Number(sh.varianceIdr) === 0 ? "Selesai & Seimbang" : "Selisih Kas",
        }))
      : localShiftLogs;

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRoleFilter, setSelectedRoleFilter] = useState("all");

  // Modals
  const [isAddStaffOpen, setIsAddStaffOpen] = useState(false);
  const [isShiftHandoverOpen, setIsShiftHandoverOpen] = useState(false);
  const [selectedStaffForSlip, setSelectedStaffForSlip] =
    useState<Staff | null>(null);

  // Form State Tambah Staf
  const [newStaff, setNewStaff] = useState({
    name: "",
    role: "Barista" as StaffRole,
    phone: "",
    email: "",
    status: "Full-Time" as StaffStatus,
    baseSalary: 3000000,
    allowance: 500000,
    currentShift: "Shift Pagi (07:00 - 15:00)",
  });

  // Form State Handover Kasir
  const [handoverForm, setHandoverForm] = useState({
    cashierName: "Rian Pratama",
    shiftName: "Shift Pagi" as const,
    startingCash: 500000,
    physicalCashCount: 1980000,
    notes: "",
  });

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(val);
  };

  const handleAddStaff = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStaff.name || !newStaff.phone) {
      toast.error("Nama dan nomor WhatsApp wajib diisi!");
      return;
    }

    const empType: EmploymentType =
      newStaff.status === "Part-Time"
        ? "part_time"
        : newStaff.status === "Kontrak"
        ? "contract"
        : "full_time";

    try {
      await createStaff({
        fullName: newStaff.name,
        role: API_ROLE_MAP[newStaff.role] || "barista",
        phone: newStaff.phone,
        email: newStaff.email || undefined,
        monthlySalaryIdr: Number(newStaff.baseSalary),
        employmentType: empType,
      });
      toast.success(`Data karyawan "${newStaff.name}" berhasil disimpan ke server!`);
    } catch {
      const created: Staff = {
        id: `STF-00${staffs.length + 1}`,
        name: newStaff.name,
        role: newStaff.role,
        phone: newStaff.phone,
        email:
          newStaff.email ||
          `${newStaff.name.toLowerCase().replace(/\s+/g, ".")}@teratur.id`,
        status: newStaff.status,
        joinedDate: new Date().toLocaleDateString("id-ID", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
        baseSalary: Number(newStaff.baseSalary),
        allowance: Number(newStaff.allowance),
        currentShift: newStaff.currentShift,
        totalSalesHandled: 0,
        totalTrx: 0,
        ratingScore: 5.0,
      };
      setLocalStaffs([created, ...localStaffs]);
      toast.info(`Data karyawan disimpan secara lokal.`);
    }

    setIsAddStaffOpen(false);
    setNewStaff({
      name: "",
      role: "Barista",
      phone: "",
      email: "",
      status: "Full-Time",
      baseSalary: 3000000,
      allowance: 500000,
      currentShift: "Shift Pagi (07:00 - 15:00)",
    });
  };

  const handleProcessShiftHandover = (e: React.FormEvent) => {
    e.preventDefault();
    const systemExpectedCash = 500000 + 1480000; // 1.980.000
    const diff = Number(handoverForm.physicalCashCount) - systemExpectedCash;

    const newLog: ShiftLog = {
      id: `SHF-${Date.now()}`,
      date: "Hari ini (Selesai)",
      shiftName: handoverForm.shiftName,
      cashierName: handoverForm.cashierName,
      startingCash: handoverForm.startingCash,
      cashSales: 1480000,
      qrisSales: 3250000,
      actualPhysicalCash: Number(handoverForm.physicalCashCount),
      difference: diff,
      notes: handoverForm.notes || "Serah terima shift kasir berhasil.",
      status: diff === 0 ? "Selesai & Seimbang" : "Selisih Kas",
    };

    setLocalShiftLogs([newLog, ...localShiftLogs]);
    setIsShiftHandoverOpen(false);
    if (diff === 0) {
      toast.success(
        "Serah terima shift selesai! Saldo uang fisik laci kasir SEIMBANG (Selisih Rp 0).",
      );
    } else {
      toast.warning(`Shift ditutup dengan selisih kas: ${formatRupiah(diff)}`);
    }
  };

  // Filter Staff
  const filteredStaffs = staffs.filter((stf) => {
    const matchesSearch =
      stf.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stf.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stf.phone.includes(searchQuery);
    const matchesRole =
      selectedRoleFilter === "all" || stf.role === selectedRoleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="bg-[#F8FAFC] min-h-screen  text-slate-800 selection:bg-[#337DBC]/10">
      <div className="mx-auto space-y-4 sm:space-y-6">
        {/* ================= HEADER ================= */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="p-2 bg-[#337DBC]/10 text-[#337DBC] rounded-xl flex items-center justify-center">
                <Users className="w-5 h-5" />
              </span>
              <h1 className="text-lg sm:text-2xl font-bold text-slate-900 tracking-tight">
                Manajemen Karyawan & Shift
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-slate-500">
              Kelola data staf, serah terima shift kasir, jadwal kerja mingguan,
              performa tim, dan payroll gaji.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <button
              onClick={() => setIsShiftHandoverOpen(true)}
              className="px-3.5 py-2 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs active:scale-95 cursor-pointer"
            >
              <Clock className="w-3.5 h-3.5 text-amber-600" />
              Serah Terima Shift Kasir
            </button>

            <button
              onClick={() => setIsAddStaffOpen(true)}
              className="px-4 py-2 bg-[#337DBC] hover:bg-[#28669b] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs shadow-[#337DBC]/30 active:scale-95 cursor-pointer"
            >
              <UserPlus className="w-3.5 h-3.5" />+ Tambah Staf Baru
            </button>
          </div>
        </div>

        {/* ================= SUMMARY STATS ================= */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-200/70 shadow-xs flex flex-col justify-between">
            <span className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Total Staf Aktif
            </span>
            <div className="mt-2">
              <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                {staffs.length}{" "}
                <span className="text-xs font-semibold text-slate-400">
                  Orang
                </span>
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                {staffs.filter((s) => s.status === "Full-Time").length}{" "}
                Full-Time •{" "}
                {staffs.filter((s) => s.status === "Part-Time").length}{" "}
                Part-Time
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-emerald-600 font-bold">
              <span>Semua Bertugas</span>
              <CheckCircle2 className="w-3 h-3" />
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200/70 shadow-xs flex flex-col justify-between">
            <span className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Shift Aktif Saat Ini
            </span>
            <div className="mt-2">
              <h3 className="text-lg sm:text-xl font-black text-[#337DBC] truncate">
                Shift Pagi
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5 truncate">
                PJ Kasir: <strong>Rian Pratama</strong>
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400 font-semibold">
              <span>07:00 - 15:00 WIB</span>
              <span className="text-[#337DBC]">3 Staf di Outlet</span>
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200/70 shadow-xs flex flex-col justify-between">
            <span className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Akurasi Kas Laci Kasir
            </span>
            <div className="mt-2">
              <h3 className="text-xl sm:text-2xl font-black text-emerald-600">
                100% Seimbang
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Selisih Kas: Rp 0 (Akurat)
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
              <span>Anti-Fraud Terjaga</span>
              <CheckCircle2 className="w-3 h-3" />
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200/70 shadow-xs flex flex-col justify-between">
            <span className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Estimasi Payroll Bulan Ini
            </span>
            <div className="mt-2">
              <h3 className="text-lg sm:text-xl font-black text-slate-900">
                {formatRupiah(
                  staffs.reduce(
                    (acc, s) => acc + s.baseSalary + s.allowance,
                    0,
                  ),
                )}
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Gaji Pokok + Tunjangan Staf
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400">
              <span>Jatuh Tempo: 28 Agu</span>
              <button
                onClick={() => setActiveTab("payroll")}
                className="text-[#337DBC] font-bold hover:underline cursor-pointer"
              >
                Rincian &rarr;
              </button>
            </div>
          </div>
        </div>

        {/* ================= NAVIGATION TABS ================= */}
        <div className="flex items-center gap-1.5 sm:gap-2 border-b border-slate-200 pb-2 overflow-x-auto scrollbar-none">
          {[
            {
              id: "directory",
              label: "Daftar Staf",
              icon: <Users className="w-4 h-4" />,
            },
            {
              id: "shift",
              label: "Shift & Kasir Handover",
              icon: <Clock className="w-4 h-4" />,
            },
            {
              id: "roster",
              label: "Jadwal Kerja (Roster)",
              icon: <Calendar className="w-4 h-4" />,
            },
            {
              id: "performance",
              label: "Performa & KPI",
              icon: <Award className="w-4 h-4" />,
            },
            {
              id: "payroll",
              label: "Payroll & Insentif",
              icon: <DollarSign className="w-4 h-4" />,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                activeTab === tab.id
                  ? "bg-[#337DBC] text-white shadow-xs shadow-[#337DBC]/30"
                  : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/60"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* ================= TAB 1: DIREKTORI & PROFIL KARYAWAN ================= */}
        {activeTab === "directory" && (
          <div className="space-y-4">
            {/* Search & Filter */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Cari nama karyawan, jabatan, atau no WhatsApp..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-[#337DBC] focus:bg-white transition-all"
                />
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
                <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0 mr-1" />
                {[
                  "all",
                  "Store Manager",
                  "Head Barista",
                  "Barista",
                  "Kasir",
                  "Kitchen / Cook",
                ].map((role) => (
                  <button
                    key={role}
                    onClick={() => setSelectedRoleFilter(role)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                      selectedRoleFilter === role
                        ? "bg-[#337DBC] text-white shadow-xs"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {role === "all" ? "Semua Jabatan" : role}
                  </button>
                ))}
              </div>
            </div>

            {/* Table / List Staf */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-50 text-slate-400 uppercase text-[10px] sm:text-[11px] font-bold border-b border-slate-200/70 tracking-wider">
                    <tr>
                      <th className="p-4">Karyawan</th>
                      <th className="p-4">Jabatan & Status</th>
                      <th className="p-4">Kontak (WhatsApp/Email)</th>
                      <th className="p-4">Penugasan Shift</th>
                      <th className="p-4">Gaji Pokok & Tunjangan</th>
                      <th className="p-4 text-center">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredStaffs.map((stf) => (
                      <tr
                        key={stf.id}
                        className="hover:bg-slate-50/70 transition-colors"
                      >
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#337DBC] to-[#84C163] text-white font-black text-sm flex items-center justify-center shrink-0">
                              {stf.name.charAt(0)}
                            </div>
                            <div>
                              <div className="font-bold text-slate-900">
                                {stf.name}
                              </div>
                              <div className="text-[11px] text-slate-400">
                                ID: {stf.id} • Gabung {stf.joinedDate}
                              </div>
                            </div>
                          </div>
                        </td>

                        <td className="p-4">
                          <div className="font-semibold text-slate-800">
                            {stf.role}
                          </div>
                          <span className="inline-block mt-0.5 text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                            {stf.status}
                          </span>
                        </td>

                        <td className="p-4">
                          <div className="text-slate-800 font-medium">
                            {stf.phone}
                          </div>
                          <div className="text-[11px] text-slate-400">
                            {stf.email}
                          </div>
                        </td>

                        <td className="p-4">
                          <span className="text-xs font-semibold text-[#337DBC] bg-blue-50 px-2 py-1 rounded-md">
                            {stf.currentShift}
                          </span>
                        </td>

                        <td className="p-4">
                          <div className="font-bold text-slate-900">
                            {formatRupiah(stf.baseSalary)}
                          </div>
                          <div className="text-[10px] text-slate-400">
                            Tunjangan: +{formatRupiah(stf.allowance)}
                          </div>
                        </td>

                        <td className="p-4 text-center">
                          <div className="flex items-center justify-center gap-1.5">
                            <a
                              href={`https://wa.me/62${stf.phone.replace(/^0/, "")}`}
                              target="_blank"
                              rel="noreferrer"
                              className="p-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-lg transition-colors cursor-pointer"
                              title="Chat WhatsApp"
                            >
                              <MessageSquare className="w-3.5 h-3.5" />
                            </a>
                            <button
                              onClick={() => {
                                setSelectedStaffForSlip(stf);
                                toast.info(
                                  `Membuka slip gaji & detail ${stf.name}`,
                                );
                              }}
                              className="px-2.5 py-1.5 bg-slate-100 hover:bg-[#337DBC] hover:text-white rounded-lg text-xs font-bold text-slate-700 transition-colors cursor-pointer"
                            >
                              Slip Gaji
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 2: MANAJEMEN SHIFT & KASIR HANDOVER ================= */}
        {activeTab === "shift" && (
          <div className="space-y-5">
            {/* Shift Card Overview */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="p-1.5 bg-emerald-50 text-emerald-700 rounded-lg font-bold text-xs flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />{" "}
                    Sedang Berjalan
                  </span>
                  <h3 className="text-base font-bold text-slate-900">
                    Shift Pagi (07:00 - 15:00 WIB)
                  </h3>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Penanggung Jawab Kasir: <strong>Rian Pratama</strong> • Modal
                  Awal Kas Laci: <strong>Rp 500.000</strong>
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsShiftHandoverOpen(true)}
                  className="px-4 py-2 bg-[#337DBC] hover:bg-[#28669b] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all cursor-pointer"
                >
                  <Clock className="w-3.5 h-3.5" /> Input Tutup & Serah Terima
                  Shift
                </button>
              </div>
            </div>

            {/* Riwayat Log Shift */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
              <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                  Riwayat Serah Terima Shift & Akuntabilitas Kasir
                </h3>
                <span className="text-xs text-slate-500 font-semibold">
                  Otomatis Terhubung POS
                </span>
              </div>

              <div className="divide-y divide-slate-100">
                {shiftLogs.map((log) => (
                  <div
                    key={log.id}
                    className="p-4 sm:p-5 hover:bg-slate-50/70 transition-colors space-y-2"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#337DBC] flex items-center justify-center font-bold text-xs">
                          <Receipt className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-slate-900">
                            {log.shiftName} • {log.date}
                          </h4>
                          <span className="text-xs text-slate-500">
                            PJ Kasir: <strong>{log.cashierName}</strong>
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span
                          className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                            log.status === "Selesai & Seimbang"
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : log.status === "Sedang Berjalan"
                                ? "bg-blue-50 text-[#337DBC] border border-blue-200"
                                : "bg-rose-50 text-rose-700 border border-rose-200"
                          }`}
                        >
                          {log.status}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-xs">
                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                        <span className="text-slate-400 text-[10px] block">
                          Modal Kas Awal
                        </span>
                        <span className="font-bold text-slate-900">
                          {formatRupiah(log.startingCash)}
                        </span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                        <span className="text-slate-400 text-[10px] block">
                          Penjualan Tunai
                        </span>
                        <span className="font-bold text-emerald-600">
                          {formatRupiah(log.cashSales)}
                        </span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                        <span className="text-slate-400 text-[10px] block">
                          Penjualan QRIS
                        </span>
                        <span className="font-bold text-[#337DBC]">
                          {formatRupiah(log.qrisSales)}
                        </span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                        <span className="text-slate-400 text-[10px] block">
                          Kas Fisik Laci
                        </span>
                        <span className="font-bold text-slate-900">
                          {formatRupiah(log.actualPhysicalCash)}
                        </span>
                      </div>
                    </div>

                    {log.notes && (
                      <p className="text-xs text-slate-500 italic bg-amber-50/50 p-2 rounded-lg border border-amber-100/60">
                        "{log.notes}"
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 3: ROSTER JADWAL KERJA MINGGUAN ================= */}
        {activeTab === "roster" && (
          <div className="space-y-4">
            <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row justify-between sm:items-center gap-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Jadwal Kerja Tim (Weekly Shift Roster)
                </h3>
                <p className="text-xs text-slate-500">
                  Penugasan shift harian untuk menjaga kelancaran operasional
                  kasir, barista, dan dapur.
                </p>
              </div>
              <button
                onClick={() =>
                  toast.success(
                    "Fitur pengaturan jadwal mingguan otomatis disimpan!",
                  )
                }
                className="px-3.5 py-2 bg-[#337DBC] hover:bg-[#28669b] text-white rounded-xl text-xs font-bold shadow-xs cursor-pointer shrink-0"
              >
                + Simpan Perubahan Jadwal
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-center text-xs">
                  <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold border-b border-slate-200">
                    <tr>
                      <th className="p-3 text-left">Nama Staf</th>
                      <th className="p-3 text-left">Role</th>
                      {DAYS_OF_WEEK.map((day) => (
                        <th key={day} className="p-3 min-w-[90px]">
                          {day}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {staffs.map((stf, idx) => (
                      <tr key={stf.id} className="hover:bg-slate-50/70">
                        <td className="p-3 text-left font-bold text-slate-900 whitespace-nowrap">
                          {stf.name}
                        </td>
                        <td className="p-3 text-left text-slate-500 whitespace-nowrap">
                          {stf.role}
                        </td>
                        {DAYS_OF_WEEK.map((_, dayIdx) => {
                          const isOff = (idx + dayIdx) % 6 === 0;
                          const isMalam = (idx + dayIdx) % 2 === 1;
                          return (
                            <td key={dayIdx} className="p-2">
                              <span
                                className={`inline-block w-full py-1.5 px-1 rounded-lg text-[10px] font-bold ${
                                  isOff
                                    ? "bg-slate-100 text-slate-400"
                                    : isMalam
                                      ? "bg-purple-50 text-purple-700 border border-purple-200"
                                      : "bg-blue-50 text-[#337DBC] border border-blue-200"
                                }`}
                              >
                                {isOff
                                  ? "Libur (Off)"
                                  : isMalam
                                    ? "Malam"
                                    : "Pagi"}
                              </span>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 4: PERFORMA & LEADERBOARD KPI ================= */}
        {activeTab === "performance" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Leaderboard Staf */}
              <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
                <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                      Leaderboard Kontribusi Penjualan
                    </h3>
                    <p className="text-base font-extrabold text-slate-900 mt-0.5">
                      Performa Staf Kasir & Barista Bulan Ini
                    </p>
                  </div>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">
                    Real-Time POS
                  </span>
                </div>

                <div className="divide-y divide-slate-100">
                  {staffs
                    .slice()
                    .sort((a, b) => b.totalSalesHandled - a.totalSalesHandled)
                    .map((stf, idx) => (
                      <div
                        key={stf.id}
                        className="p-4 flex items-center justify-between gap-3 hover:bg-slate-50/70"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-8 h-8 rounded-xl flex items-center justify-center font-black text-xs ${
                              idx === 0
                                ? "bg-amber-500 text-white"
                                : idx === 1
                                  ? "bg-slate-300 text-slate-800"
                                  : "bg-slate-100 text-slate-600"
                            }`}
                          >
                            #{idx + 1}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="text-sm font-bold text-slate-900">
                                {stf.name}
                              </h4>
                              <span className="text-[10px] text-slate-400">
                                ({stf.role})
                              </span>
                            </div>
                            <p className="text-xs text-slate-400">
                              {stf.totalTrx} Transaksi Dilayani • Rating: ⭐{" "}
                              {stf.ratingScore}
                            </p>
                          </div>
                        </div>

                        <div className="text-right">
                          <div className="text-sm font-black text-[#337DBC]">
                            {formatRupiah(stf.totalSalesHandled)}
                          </div>
                          <span className="text-[10px] text-slate-400">
                            Kontribusi Omset
                          </span>
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              {/* Box KPI Standar Layanan */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                    Standar Kualitas & Service
                  </h3>
                  <p className="text-base font-extrabold text-slate-900 mt-0.5">
                    Evaluasi Tim Teratur
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-slate-600">
                        Kecepatan Sajian Pesanan
                      </span>
                      <span className="text-emerald-600">~2.4 Menit / Cup</span>
                    </div>
                    <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-emerald-500 h-full w-[90%]" />
                    </div>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-slate-600">
                        Akurasi Resep & Min. Waste
                      </span>
                      <span className="text-[#337DBC]">99.7% Akurat</span>
                    </div>
                    <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-[#337DBC] h-full w-[95%]" />
                    </div>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-slate-600">
                        Kepuasan Pelanggan (CSAT)
                      </span>
                      <span className="text-amber-600">4.8 / 5.0 ⭐</span>
                    </div>
                    <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-amber-500 h-full w-[96%]" />
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-blue-50 text-xs text-[#337DBC] border border-blue-100">
                  💡 <strong>Info Insentif:</strong> Staf peringkat 1 & 2 berhak
                  atas bonus bulanan sebesar 5% dari target omset.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 5: PAYROLL & INSENTIF ================= */}
        {activeTab === "payroll" && (
          <div className="space-y-4">
            <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row justify-between sm:items-center gap-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Rekap Payroll & Insentif Staf
                </h3>
                <p className="text-xs text-slate-500">
                  Perhitungan gaji pokok, tunjangan kehadiran, dan bonus
                  insentif penjualan menu.
                </p>
              </div>

              <button
                onClick={() =>
                  toast.success(
                    "Laporan rekap payroll berhasil diekspor ke Excel!",
                  )
                }
                className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer shrink-0"
              >
                <FileSpreadsheet className="w-3.5 h-3.5" /> Export Rekap Payroll
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-50 text-slate-400 uppercase text-[10px] sm:text-[11px] font-bold border-b border-slate-200/70 tracking-wider">
                    <tr>
                      <th className="p-4">Staf</th>
                      <th className="p-4">Gaji Pokok</th>
                      <th className="p-4">Tunjangan</th>
                      <th className="p-4">Bonus Insentif</th>
                      <th className="p-4">Total Diterima</th>
                      <th className="p-4 text-center">Slip Gaji</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {staffs.map((stf) => {
                      const bonus = Math.round(stf.totalSalesHandled * 0.015);
                      const totalGaji = stf.baseSalary + stf.allowance + bonus;
                      return (
                        <tr
                          key={stf.id}
                          className="hover:bg-slate-50/70 transition-colors"
                        >
                          <td className="p-4">
                            <div className="font-bold text-slate-900">
                              {stf.name}
                            </div>
                            <div className="text-[11px] text-slate-400">
                              {stf.role} • {stf.status}
                            </div>
                          </td>
                          <td className="p-4 font-semibold text-slate-800">
                            {formatRupiah(stf.baseSalary)}
                          </td>
                          <td className="p-4 text-slate-600">
                            {formatRupiah(stf.allowance)}
                          </td>
                          <td className="p-4 font-bold text-emerald-600">
                            +{formatRupiah(bonus)}
                          </td>
                          <td className="p-4 font-black text-[#337DBC] text-sm">
                            {formatRupiah(totalGaji)}
                          </td>
                          <td className="p-4 text-center">
                            <button
                              onClick={() => setSelectedStaffForSlip(stf)}
                              className="px-3 py-1.5 bg-slate-100 hover:bg-[#337DBC] hover:text-white rounded-lg text-xs font-bold text-slate-700 transition-colors cursor-pointer"
                            >
                              Cetak Slip
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================= MODAL: TAMBAH KARYAWAN ================= */}
        {isAddStaffOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
              <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div className="flex items-center gap-2">
                  <UserPlus className="w-5 h-5 text-[#337DBC]" />
                  <h3 className="font-bold text-slate-900 text-base">
                    Tambah Data Karyawan Baru
                  </h3>
                </div>
                <button
                  onClick={() => setIsAddStaffOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form
                onSubmit={handleAddStaff}
                className="p-5 space-y-4 text-xs sm:text-sm"
              >
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Nama Lengkap Karyawan *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Fajar Hidayat"
                    value={newStaff.name}
                    onChange={(e) =>
                      setNewStaff({ ...newStaff, name: e.target.value })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#337DBC] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Posisi / Jabatan *
                    </label>
                    <select
                      value={newStaff.role}
                      onChange={(e) =>
                        setNewStaff({
                          ...newStaff,
                          role: e.target.value as StaffRole,
                        })
                      }
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#337DBC] focus:outline-none"
                    >
                      <option value="Barista">Barista</option>
                      <option value="Head Barista">Head Barista</option>
                      <option value="Kasir">Kasir</option>
                      <option value="Kitchen / Cook">Kitchen / Cook</option>
                      <option value="Store Manager">Store Manager</option>
                      <option value="Helper / Server">Helper / Server</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Status Kepegawaian
                    </label>
                    <select
                      value={newStaff.status}
                      onChange={(e) =>
                        setNewStaff({
                          ...newStaff,
                          status: e.target.value as StaffStatus,
                        })
                      }
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#337DBC] focus:outline-none"
                    >
                      <option value="Full-Time">Full-Time</option>
                      <option value="Part-Time">Part-Time</option>
                      <option value="Kontrak">Kontrak</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Nomor WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 081234567890"
                      value={newStaff.phone}
                      onChange={(e) =>
                        setNewStaff({ ...newStaff, phone: e.target.value })
                      }
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#337DBC] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. fajar@gmail.com"
                      value={newStaff.email}
                      onChange={(e) =>
                        setNewStaff({ ...newStaff, email: e.target.value })
                      }
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#337DBC] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Gaji Pokok (Rp)
                    </label>
                    <input
                      type="number"
                      value={newStaff.baseSalary}
                      onChange={(e) =>
                        setNewStaff({
                          ...newStaff,
                          baseSalary: Number(e.target.value),
                        })
                      }
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#337DBC] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Tunjangan (Rp)
                    </label>
                    <input
                      type="number"
                      value={newStaff.allowance}
                      onChange={(e) =>
                        setNewStaff({
                          ...newStaff,
                          allowance: Number(e.target.value),
                        })
                      }
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#337DBC] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setIsAddStaffOpen(false)}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-100 cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-[#337DBC] hover:bg-[#28669b] text-white shadow-xs cursor-pointer"
                  >
                    Simpan Data Staf
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ================= MODAL: SERAH TERIMA SHIFT KASIR ================= */}
        {isShiftHandoverOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
              <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-amber-600" />
                  <h3 className="font-bold text-slate-900 text-base">
                    Serah Terima & Tutup Shift Kasir
                  </h3>
                </div>
                <button
                  onClick={() => setIsShiftHandoverOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form
                onSubmit={handleProcessShiftHandover}
                className="p-5 space-y-4 text-xs sm:text-sm"
              >
                <div className="p-3 bg-blue-50/60 rounded-xl border border-blue-100 text-xs space-y-1">
                  <div className="flex justify-between text-slate-600">
                    <span>Kas Awal Laci:</span>
                    <span className="font-bold">Rp 500.000</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Penjualan Tunai Shift:</span>
                    <span className="font-bold text-emerald-600">
                      + Rp 1.480.000
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-900 font-black pt-1 border-t border-blue-200">
                    <span>Target Kas Fisik di Laci:</span>
                    <span className="text-[#337DBC]">Rp 1.980.000</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      PJ Kasir yang Bertugas
                    </label>
                    <select
                      value={handoverForm.cashierName}
                      onChange={(e) =>
                        setHandoverForm({
                          ...handoverForm,
                          cashierName: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#337DBC] focus:outline-none"
                    >
                      {staffs.map((s) => (
                        <option key={s.id} value={s.name}>
                          {s.name} ({s.role})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Shift
                    </label>
                    <select
                      value={handoverForm.shiftName}
                      onChange={(e) =>
                        setHandoverForm({
                          ...handoverForm,
                          shiftName: e.target.value as any,
                        })
                      }
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#337DBC] focus:outline-none"
                    >
                      <option value="Shift Pagi">Shift Pagi</option>
                      <option value="Shift Malam">Shift Malam</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Hitungan Uang Fisik Aktual di Laci (Rp) *
                  </label>
                  <input
                    type="number"
                    required
                    value={handoverForm.physicalCashCount}
                    onChange={(e) =>
                      setHandoverForm({
                        ...handoverForm,
                        physicalCashCount: Number(e.target.value),
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 font-black text-slate-900 focus:bg-white focus:border-[#337DBC] focus:outline-none"
                  />
                  <span className="text-[11px] text-slate-400 mt-1 block">
                    Hitung seluruh uang lembaran & koin di laci kasir sebelum
                    serah terima ke kasir shift berikutnya.
                  </span>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Catatan Serah Terima / Pesan untuk Shift Lanjutan
                  </label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Biji kopi sisa 1.8kg, fresh milk aman, EDC BCA sudah di-settlement..."
                    value={handoverForm.notes}
                    onChange={(e) =>
                      setHandoverForm({
                        ...handoverForm,
                        notes: e.target.value,
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#337DBC] focus:outline-none resize-none"
                  />
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setIsShiftHandoverOpen(false)}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-100 cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-[#337DBC] hover:bg-[#28669b] text-white shadow-xs cursor-pointer"
                  >
                    Konfirmasi Serah Terima Shift
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ================= MODAL: SLIP GAJI KARYAWAN ================= */}
        {selectedStaffForSlip && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
              <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div className="flex items-center gap-2">
                  <Receipt className="w-5 h-5 text-[#337DBC]" />
                  <h3 className="font-bold text-slate-900 text-base">
                    Slip Gaji Karyawan TERATUR
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedStaffForSlip(null)}
                  className="p-1 rounded-lg text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 space-y-4 text-xs sm:text-sm">
                <div className="text-center pb-3 border-b border-dashed border-slate-200">
                  <h4 className="font-extrabold text-base text-slate-900">
                    {selectedStaffForSlip.name}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {selectedStaffForSlip.role} • {selectedStaffForSlip.id}
                  </p>
                  <span className="text-[10px] text-slate-400">
                    Periode: Agustus 2024
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">Gaji Pokok:</span>
                    <span className="font-bold text-slate-900">
                      {formatRupiah(selectedStaffForSlip.baseSalary)}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">
                      Tunjangan Kehadiran & Posisi:
                    </span>
                    <span className="font-bold text-slate-900">
                      +{formatRupiah(selectedStaffForSlip.allowance)}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">
                      Bonus Insentif Penjualan:
                    </span>
                    <span className="font-bold text-emerald-600">
                      +
                      {formatRupiah(
                        Math.round(
                          selectedStaffForSlip.totalSalesHandled * 0.015,
                        ),
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">
                      Potongan Kasbon / Denda:
                    </span>
                    <span className="font-bold text-slate-400">Rp 0</span>
                  </div>
                  <div className="flex justify-between py-2 bg-slate-50 p-2.5 rounded-xl font-black text-sm text-slate-900">
                    <span>Gaji Bersih Diterima (THP):</span>
                    <span className="text-[#337DBC]">
                      {formatRupiah(
                        selectedStaffForSlip.baseSalary +
                          selectedStaffForSlip.allowance +
                          Math.round(
                            selectedStaffForSlip.totalSalesHandled * 0.015,
                          ),
                      )}
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <a
                    href={`https://wa.me/62${selectedStaffForSlip.phone.replace(/^0/, "")}?text=${encodeURIComponent(
                      `Halo ${selectedStaffForSlip.name}, berikut adalah rincian slip gaji periode Agustus 2024 dari TERATUR.`,
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
                  >
                    <MessageSquare className="w-3.5 h-3.5" /> Kirim via WhatsApp
                  </a>

                  <button
                    onClick={() => {
                      toast.success(
                        `Slip gaji ${selectedStaffForSlip.name} berhasil dicetak!`,
                      );
                      setSelectedStaffForSlip(null);
                    }}
                    className="px-3.5 py-2 bg-[#337DBC] hover:bg-[#28669b] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" /> Cetak Slip
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const KaryawanPage: React.FC = () => (
  <DashboardLayout>
    <KaryawanContent />
  </DashboardLayout>
);

export default KaryawanPage;
