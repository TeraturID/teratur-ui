export const rupiah = (val: number) => "Rp " + val.toLocaleString("id-ID");

export const now = () =>
  new Date().toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });

export const FILE_SIZE_LIMIT_MB = 8;

export const makeDemoReceiptSvg = (
  storeName: string,
  receiptNo: string,
  dateStr: string,
  itemName: string,
  qtyStr: string,
  priceStr: string,
  totalStr: string,
  payMethod: string,
) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="380" height="480" viewBox="0 0 380 480">
    <rect x="15" y="15" width="350" height="450" rx="8" fill="#FFFFFF" stroke="#E2E2E2" stroke-width="1.5"/>
    <circle cx="190" cy="58" r="16" fill="#0A0A0A"/>
    <text x="190" y="64" text-anchor="middle" fill="#FFFFFF" font-family="monospace" font-size="13" font-weight="bold">T</text>
    <text x="190" y="94" text-anchor="middle" fill="#0A0A0A" font-family="sans-serif" font-size="14" font-weight="900">${storeName.toUpperCase()}</text>
    <text x="190" y="112" text-anchor="middle" fill="#525252" font-family="sans-serif" font-size="10">BUKTI PEMBELIAN RESMI</text>
    <line x1="35" y1="126" x2="345" y2="126" stroke="#E2E2E2" stroke-width="1.2" stroke-dasharray="4 4"/>
    <text x="40" y="148" fill="#525252" font-family="monospace" font-size="10">No. Struk :</text>
    <text x="340" y="148" text-anchor="end" fill="#0A0A0A" font-family="monospace" font-size="10" font-weight="bold">${receiptNo}</text>
    <text x="40" y="166" fill="#525252" font-family="monospace" font-size="10">Tanggal   :</text>
    <text x="340" y="166" text-anchor="end" fill="#0A0A0A" font-family="monospace" font-size="10">${dateStr}</text>
    <line x1="35" y1="182" x2="345" y2="182" stroke="#E2E2E2" stroke-width="1.2" stroke-dasharray="4 4"/>
    <text x="40" y="202" fill="#525252" font-family="sans-serif" font-size="10" font-weight="bold">ITEM</text>
    <text x="340" y="202" text-anchor="end" fill="#525252" font-family="sans-serif" font-size="10" font-weight="bold">TOTAL</text>
    <text x="40" y="226" fill="#0A0A0A" font-family="sans-serif" font-size="12" font-weight="bold">${itemName}</text>
    <text x="40" y="244" fill="#525252" font-family="monospace" font-size="10">${qtyStr} × ${priceStr}</text>
    <text x="340" y="235" text-anchor="end" fill="#0A0A0A" font-family="monospace" font-size="12" font-weight="bold">${totalStr}</text>
    <line x1="35" y1="268" x2="345" y2="268" stroke="#E2E2E2" stroke-width="1.2" stroke-dasharray="4 4"/>
    <text x="40" y="294" fill="#0A0A0A" font-family="sans-serif" font-size="12" font-weight="bold">TOTAL TAGIHAN</text>
    <text x="340" y="294" text-anchor="end" fill="#DC2626" font-family="monospace" font-size="14" font-weight="900">${totalStr}</text>
    <text x="40" y="318" fill="#525252" font-family="monospace" font-size="10">Metode Bayar :</text>
    <text x="340" y="318" text-anchor="end" fill="#0A0A0A" font-family="monospace" font-size="10" font-weight="bold">${payMethod}</text>
    <text x="40" y="336" fill="#525252" font-family="monospace" font-size="10">Status        :</text>
    <text x="340" y="336" text-anchor="end" fill="#1D7F0E" font-family="monospace" font-size="10" font-weight="bold">LUNAS / PAID</text>
    <line x1="35" y1="356" x2="345" y2="356" stroke="#E2E2E2" stroke-width="1.2" stroke-dasharray="4 4"/>
    <rect x="60" y="370" width="260" height="32" rx="6" fill="#EBF3FF" stroke="#0066FF" stroke-width="1" stroke-dasharray="3 3"/>
    <text x="190" y="390" text-anchor="middle" fill="#0052CC" font-family="sans-serif" font-size="10" font-weight="bold">✨ AI VISION OCR — TERATUR AI</text>
  </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
};
