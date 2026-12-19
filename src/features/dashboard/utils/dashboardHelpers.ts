export const timeRangeToApiRange = (
  tr: string,
): "today" | "yesterday" | "week" | "month" => {
  const map: Record<string, "today" | "yesterday" | "week" | "month"> = {
    hari: "today",
    kemarin: "yesterday",
    minggu: "week",
    bulan: "month",
  };
  return map[tr] || "month";
};

export const formatRupiah = (val: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(val || 0);

export const formatTrend = (pct: number, invert = false) => {
  if (pct === 0) return "Tidak ada perubahan";
  const isPositive = invert ? pct < 0 : pct > 0;
  return `${isPositive ? "+" : "-"}${Math.abs(pct)}%`;
};
