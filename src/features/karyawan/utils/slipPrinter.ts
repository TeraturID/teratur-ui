import type { PayrollStub } from "@/shared/types/api";
import type { Staff } from "@/features/karyawan/types";
import { formatPayrollPeriod } from "@/features/karyawan/utils/payrollHelpers";

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const rupiah = (value: number) => `Rp ${Number(value || 0).toLocaleString("id-ID")}`;

export const printPayrollSlip = (staff: Staff, payroll: PayrollStub) => {
  const win = window.open("", "_blank", "width=460,height=680");
  if (!win) return false;

  const period = formatPayrollPeriod(payroll.periodStart, payroll.periodEnd);
  win.document.write(`<!doctype html>
<html>
<head>
<title>Slip Gaji ${escapeHtml(staff.name)}</title>
<style>
body{font-family:monospace;font-size:12px;padding:16px;color:#0A0A0A;width:320px;margin:0 auto}
h1{font-size:14px;text-align:center;margin:0 0 4px}
p{margin:2px 0;text-align:center}
table{width:100%;border-collapse:collapse;margin-top:8px}
td{padding:3px 0;vertical-align:top}
.right{text-align:right}
hr{border:none;border-top:1px dashed #999;margin:8px 0}
.total{font-weight:bold;font-size:13px}
</style>
</head>
<body>
<h1>SLIP GAJI KARYAWAN</h1>
<p>TERATUR</p>
<hr/>
<table>
<tr><td>Nama</td><td class="right">${escapeHtml(staff.name)}</td></tr>
<tr><td>Jabatan</td><td class="right">${escapeHtml(staff.role)}</td></tr>
<tr><td>Status</td><td class="right">${escapeHtml(staff.status)}</td></tr>
<tr><td>Periode</td><td class="right">${escapeHtml(period)}</td></tr>
</table>
<hr/>
<table>
<tr><td>Gaji Pokok</td><td class="right">${rupiah(payroll.baseSalaryIdr)}</td></tr>
<tr><td>Bonus</td><td class="right">+${rupiah(payroll.bonusIdr)}</td></tr>
<tr><td>Potongan</td><td class="right">-${rupiah(payroll.deductionsIdr)}</td></tr>
<tr class="total"><td>GAJI BERSIH</td><td class="right">${rupiah(payroll.totalNetIdr)}</td></tr>
</table>
${payroll.notes ? `<hr/><p>${escapeHtml(payroll.notes)}</p>` : ""}
<script>window.onload=function(){window.focus();window.print();};</script>
</body>
</html>`);
  win.document.close();
  return true;
};
