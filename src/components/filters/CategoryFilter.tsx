import { useUIStore } from '../../store/uiStore';
import { DEFAULT_CATEGORIES } from '../../constants/categories';
import type { LocationType } from '../../types';

export function CategoryFilter() {
  const { activeLocation, activeCategory, setCategory } = useUIStore();

  const categories = activeLocation === 'all'
    ? DEFAULT_CATEGORIES
    : DEFAULT_CATEGORIES.filter((c) => c.location === (activeLocation as LocationType));

  if (categories.length === 0) return null;

  return (
    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
      <button
        onClick={() => setCategory('')}
        className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium touch-manipulation ${
          !activeCategory ? 'bg-gray-800 text-white' : 'bg-white text-gray-600 border border-gray-200'
        }`}
      >
        All
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => setCategory(activeCategory === cat.name ? '' : cat.name)}
          className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium touch-manipulation ${
            activeCategory === cat.name
              ? 'bg-gray-800 text-white'
              : 'bg-white text-gray-600 border border-gray-200'
          }`}
        >
          {cat.icon} {cat.name}
        </button>
      ))}
    </div>
  );
}
