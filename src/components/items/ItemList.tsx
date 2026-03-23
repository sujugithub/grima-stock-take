import { useItemStore } from '../../store/itemStore';
import { useUIStore } from '../../store/uiStore';
import { ItemCard } from './ItemCard';

export function ItemList() {
  const { activeLocation, activeCategory, searchQuery } = useUIStore();
  const getFilteredItems = useItemStore((s) => s.getFilteredItems);
  const items = getFilteredItems(activeLocation, activeCategory, searchQuery);

  if (items.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <div className="text-5xl mb-3">📦</div>
        <p className="font-medium">No items yet</p>
        <p className="text-sm mt-1">Use the bar above to quick-add, or tap + Add Item</p>
      </div>
    );
  }

  return (
    <div className="space-y-3 pb-4">
      {items.map((item) => (
        <div key={item.id} className="animate-slide-in">
          <ItemCard item={item} />
        </div>
      ))}
    </div>
  );
}
