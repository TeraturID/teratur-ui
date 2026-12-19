export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(value);
};

export const formatRupiah = (value: number): string =>
  'Rp ' + Math.round(value || 0).toLocaleString('id-ID');
