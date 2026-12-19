export const createReceiptSvg = (
  storeName: string,
  receiptNo: string,
  dateStr: string,
  itemName: string,
  qtyStr: string,
  priceStr: string,
  totalStr: string,
  payMethod: string,
) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="520" viewBox="0 0 400 520">
    <defs>
      <filter id="shadow" x="-5%" y="-5%" width="110%" height="110%">
        <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#000000" flood-opacity="0.1" />
      </filter>
    </defs>
    <rect x="20" y="20" width="360" height="480" rx="8" fill="#FFFDF8" stroke="#E2E8F0" stroke-width="2" filter="url(#shadow)" />
    <!-- Header -->
    <circle cx="200" cy="65" r="18" fill="#1E293B" />
    <text x="200" y="70" text-anchor="middle" fill="#FFFFFF" font-family="monospace" font-size="14" font-weight="bold">T</text>
    <text x="200" y="105" text-anchor="middle" fill="#1E293B" font-family="sans-serif" font-size="16" font-weight="900">${storeName.toUpperCase()}</text>
    <text x="200" y="125" text-anchor="middle" fill="#64748B" font-family="sans-serif" font-size="11">NOTA RESMI PEMBELIAN &amp; STRUK KASIR</text>
    <line x1="40" y1="140" x2="360" y2="140" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="4 4" />
    
    <!-- Info -->
    <text x="45" y="165" fill="#64748B" font-family="monospace" font-size="11">No. Struk :</text>
    <text x="355" y="165" text-anchor="end" fill="#1E293B" font-family="monospace" font-size="11" font-weight="bold">${receiptNo}</text>
    <text x="45" y="185" fill="#64748B" font-family="monospace" font-size="11">Tanggal   :</text>
    <text x="355" y="185" text-anchor="end" fill="#1E293B" font-family="monospace" font-size="11">${dateStr}</text>
    
    <line x1="40" y1="205" x2="360" y2="205" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="4 4" />

    <!-- Table Header -->
    <text x="45" y="225" fill="#475569" font-family="sans-serif" font-size="11" font-weight="bold">ITEM / DESKRIPSI</text>
    <text x="355" y="225" text-anchor="end" fill="#475569" font-family="sans-serif" font-size="11" font-weight="bold">TOTAL</text>

    <!-- Item -->
    <text x="45" y="255" fill="#0F172A" font-family="sans-serif" font-size="12" font-weight="bold">${itemName}</text>
    <text x="45" y="275" fill="#64748B" font-family="monospace" font-size="11">${qtyStr} x ${priceStr}</text>
    <text x="355" y="265" text-anchor="end" fill="#0F172A" font-family="monospace" font-size="13" font-weight="bold">${totalStr}</text>

    <line x1="40" y1="310" x2="360" y2="310" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="4 4" />

    <!-- Summary -->
    <text x="45" y="340" fill="#1E293B" font-family="sans-serif" font-size="13" font-weight="bold">TOTAL TAGIHAN</text>
    <text x="355" y="340" text-anchor="end" fill="#DC2626" font-family="monospace" font-size="16" font-weight="900">${totalStr}</text>
    
    <text x="45" y="370" fill="#64748B" font-family="monospace" font-size="11">Metode Bayar :</text>
    <text x="355" y="370" text-anchor="end" fill="#1E293B" font-family="monospace" font-size="11" font-weight="bold">${payMethod}</text>

    <text x="45" y="390" fill="#64748B" font-family="monospace" font-size="11">Status Bayar :</text>
    <text x="355" y="390" text-anchor="end" fill="#16A34A" font-family="monospace" font-size="11" font-weight="bold">LUNAS / PAID</text>

    <line x1="40" y1="415" x2="360" y2="415" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="4 4" />

    <!-- Footer AI stamp -->
    <rect x="70" y="430" width="260" height="36" rx="6" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1" stroke-dasharray="3 3" />
    <text x="200" y="452" text-anchor="middle" fill="#1D4ED8" font-family="sans-serif" font-size="11" font-weight="bold">&#x2728; AI VISION OCR EXTRACTED</text>
  </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
};
