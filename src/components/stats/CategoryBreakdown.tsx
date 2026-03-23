import type { StockItem } from '../../types';
import { DEFAULT_CATEGORIES, LOCATIONS } from '../../constants/categories';

interface CategoryBreakdownProps {
  items: StockItem[];
}

export function CategoryBreakdown({ items }: CategoryBreakdownProps) {
  return (
    <div className="space-y-4">
      {LOCATIONS.map((loc) => {
        const locationItems = items.filter((i) => i.location === loc.id);
        if (locationItems.length === 0) return null;

        const categories = DEFAULT_CATEGORIES.filter((c) => c.location === loc.id);
        const totalQty = locationItems.reduce((sum, i) => sum + i.quantity, 0);

        return (
          <div key={loc.id}>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">{loc.icon}</span>
              <h3 className="font-semibold text-gray-800">{loc.name}</h3>
              <span className="ml-auto text-sm text-gray-500">{locationItems.length} items · {totalQty} qty</span>
            </div>
            <div className="space-y-1.5">
              {categories.map((cat) => {
                const catItems = locationItems.filter((i) => i.category === cat.name);
                if (catItems.length === 0) return null;
                const catQty = catItems.reduce((sum, i) => sum + i.quantity, 0);
                return (
                  <div key={cat.id} className="flex items-center bg-gray-50 rounded-xl px-3 py-2">
                    <span className="text-base mr-2">{cat.icon}</span>
                    <span className="text-sm text-gray-700 flex-1">{cat.name}</span>
                    <span className="text-xs text-gray-500 mr-2">{catItems.length} items</span>
                    <span className="text-sm font-semibold text-gray-900 min-w-[2rem] text-right">{catQty}</span>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
