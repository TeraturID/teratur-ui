import type { TransactionRecord } from "../types";

interface ReceiptOutlet {
  name?: string;
  address?: string | null;
  city?: string | null;
}

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const rupiah = (value: number) => `Rp ${value.toLocaleString("id-ID")}`;

export const printTransactionReceipt = (
  tx: TransactionRecord,
  outlet?: ReceiptOutlet | null,
) => {
  const win = window.open("", "_blank", "width=420,height=640");
  if (!win) return false;

  const outletName = outlet?.name || "Outlet";
  const outletAddress = [outlet?.address, outlet?.city]
    .filter(Boolean)
    .join(", ");

  const rows = tx.items
    .map(
      (item) =>
        `<tr><td>${escapeHtml(item.namaItem)}<br/><small>${item.jumlah} x ${rupiah(
          item.hargaSatuan,
        )}</small></td><td class="right">${rupiah(item.totalHarga)}</td></tr>`,
    )
    .join("");

  const discountRow =
    tx.diskon > 0
      ? `<tr><td>Diskon / Promo</td><td class="right">-${rupiah(tx.diskon)}</td></tr>`
      : "";

  win.document.write(`<!doctype html>
<html>
<head>
<title>${escapeHtml(tx.noNota)}</title>
<style>
body{font-family:monospace;font-size:12px;padding:16px;color:#0A0A0A;width:280px;margin:0 auto}
h1{font-size:14px;text-align:center;margin:0 0 4px}
p{margin:2px 0;text-align:center}
table{width:100%;border-collapse:collapse;margin-top:8px}
td{padding:2px 0;vertical-align:top}
.right{text-align:right}
hr{border:none;border-top:1px dashed #999;margin:8px 0}
.total{font-weight:bold;font-size:13px}
</style>
</head>
<body>
<h1>${escapeHtml(outletName.toUpperCase())}</h1>
${outletAddress ? `<p>${escapeHtml(outletAddress)}</p>` : ""}
<p>${escapeHtml(tx.noNota)}</p>
<hr/>
<table>
<tr><td>Waktu</td><td class="right">${escapeHtml(tx.waktu)}</td></tr>
<tr><td>Kasir</td><td class="right">${escapeHtml(tx.kasir)}</td></tr>
<tr><td>Layanan</td><td class="right">${escapeHtml(tx.tipePesanan)}</td></tr>
<tr><td>Bayar</td><td class="right">${escapeHtml(tx.metodePembayaran)}</td></tr>
</table>
<hr/>
<table>${rows}</table>
<hr/>
<table>
<tr><td>Subtotal</td><td class="right">${rupiah(tx.subtotal)}</td></tr>
${discountRow}
<tr><td>Pajak</td><td class="right">${rupiah(tx.pajak)}</td></tr>
<tr class="total"><td>TOTAL BAYAR</td><td class="right">${rupiah(tx.totalBayar)}</td></tr>
</table>
<script>window.onload=function(){window.focus();window.print();};</script>
</body>
</html>`);
  win.document.close();
  return true;
};
