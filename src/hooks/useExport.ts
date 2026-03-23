import { useItemStore } from '../store/itemStore';
import { downloadCSV } from '../utils/export';
import { shareStockSummary } from '../utils/share';
import { backupToJSON, restoreFromJSON } from '../db/sync';

export function useExport() {
  const items = useItemStore((s) => s.items);
  const loadItems = useItemStore((s) => s.loadItems);

  const exportCSV = () => downloadCSV(items);

  const share = () => shareStockSummary(items);

  const backup = () => backupToJSON();

  const restore = async (file: File) => {
    const result = await restoreFromJSON(file);
    await loadItems();
    return result;
  };

  return { exportCSV, share, backup, restore };
}
