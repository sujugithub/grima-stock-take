import type { StockItem } from '../types';
import { formatDate } from './format';
import { downloadCSV } from './export';

export async function shareStockSummary(items: StockItem[]): Promise<void> {
  const totalQty = items.reduce((sum, i) => sum + i.quantity, 0);
  const freezerQty = items.filter((i) => i.location === 'freezer').reduce((sum, i) => sum + i.quantity, 0);
  const coolRoomQty = items.filter((i) => i.location === 'small_cool_room').reduce((sum, i) => sum + i.quantity, 0);
  const shopFloorQty = items.filter((i) => i.location === 'shop_floor').reduce((sum, i) => sum + i.quantity, 0);

  const text = [
    `📦 Grima Brothers Stock Take — ${formatDate(new Date())}`,
    ``,
    `Total: ${items.length} items, ${totalQty} qty`,
    `🥶 Freezer: ${freezerQty} boxes`,
    `❄️  Cool Room: ${coolRoomQty} units`,
    `🏪 Shop Floor: ${shopFloorQty} units`,
  ].join('\n');

  if (navigator.share) {
    try {
      await navigator.share({ title: 'Stock Take Summary', text });
      return;
    } catch {
      // user cancelled or not supported — fall through
    }
  }

  try {
    await navigator.clipboard.writeText(text);
    alert('Summary copied to clipboard!');
  } catch {
    // clipboard not available, fall back to CSV download
    downloadCSV(items);
  }
}
