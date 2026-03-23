import { useUIStore } from '../../store/uiStore';
import { LOCATIONS } from '../../constants/categories';
import type { LocationType } from '../../types';

export function LocationFilter() {
  const { activeLocation, setLocation } = useUIStore();

  return (
    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
      <button
        onClick={() => setLocation('all')}
        className={`shrink-0 px-4 py-2 rounded-xl text-sm font-medium touch-manipulation ${
          activeLocation === 'all'
            ? 'bg-emerald-600 text-white'
            : 'bg-white text-gray-600 border border-gray-200'
        }`}
      >
        📋 All
      </button>
      {LOCATIONS.map((loc) => (
        <button
          key={loc.id}
          onClick={() => setLocation(loc.id as LocationType)}
          className={`shrink-0 px-4 py-2 rounded-xl text-sm font-medium touch-manipulation ${
            activeLocation === loc.id
              ? 'bg-emerald-600 text-white'
              : 'bg-white text-gray-600 border border-gray-200'
          }`}
        >
          {loc.icon} {loc.subtitle}
        </button>
      ))}
    </div>
  );
}
