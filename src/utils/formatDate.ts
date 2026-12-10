import { format } from 'date-fns';
import { id } from 'date-fns/locale';

export const formatDate = (date: Date | string | number, formatStr: string = 'PPPP'): string => {
  const d = typeof date === 'string' || typeof date === 'number' ? new Date(date) : date;
  return format(d, formatStr, { locale: id });
};
