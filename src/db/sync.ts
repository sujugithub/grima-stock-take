import { db } from './database';
import type { StockItem } from '../types';
import { format } from 'date-fns';

export async function backupToJSON(): Promise<void> {
  const items = await db.items.toArray();
  const data = JSON.stringify({ exportedAt: new Date().toISOString(), items }, null, 2);
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `grima-backup-${format(new Date(), 'yyyy-MM-dd')}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export async function restoreFromJSON(file: File): Promise<{ count: number }> {
  const text = await file.text();
  const data = JSON.parse(text) as { items: StockItem[] };
  if (!Array.isArray(data.items)) throw new Error('Invalid backup file');

  await db.items.clear();
  await db.items.bulkAdd(data.items);
  return { count: data.items.length };
}
