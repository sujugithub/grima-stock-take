import type { StockItem } from '../types';
import { formatDateTime } from './format';
import { format } from 'date-fns';

export function generateCSV(items: StockItem[]): string {
  const headers = ['Name', 'Category', 'Location', 'Quantity', 'Unit', 'Barcode', 'Notes', 'Last Counted'];

  const locationLabel: Record<string, string> = {
    freezer: 'Freezer',
    small_cool_room: 'Small Cool Room',
    shop_floor: 'Shop Floor',
  };

  const rows = items.map((item) => [
    item.name,
    item.category,
    locationLabel[item.location] ?? item.location,
    String(item.quantity),
    item.unit,
    item.barcode ?? '',
    item.notes ?? '',
    formatDateTime(item.lastCounted),
  ]);

  const escape = (val: string) => `"${val.replace(/"/g, '""')}"`;
  return [headers, ...rows].map((row) => row.map(escape).join(',')).join('\n');
}

export function downloadCSV(items: StockItem[]): void {
  const csv = generateCSV(items);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `grima-stock-${format(new Date(), 'yyyy-MM-dd')}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
