import { useUIStore } from '../../store/uiStore';
import { LOCATIONS } from '../../constants/categories';
import type { LocationType } from '../../types';

export function BottomNav() {
  const { activeLocation, setLocation } = useUIStore();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex max-w-[480px] mx-auto z-10">
      <button
        onClick={() => setLocation('all')}
        className={`flex-1 flex flex-col items-center py-3 text-xs font-medium touch-manipulation ${
          activeLocation === 'all' ? 'text-emerald-600' : 'text-gray-500'
        }`}
      >
        <span className="text-xl mb-0.5">📋</span>
        <span>All</span>
      </button>
      {LOCATIONS.map((loc) => (
        <button
          key={loc.id}
          onClick={() => setLocation(loc.id as LocationType)}
          className={`flex-1 flex flex-col items-center py-3 text-xs font-medium touch-manipulation ${
            activeLocation === loc.id ? 'text-emerald-600' : 'text-gray-500'
          }`}
        >
          <span className="text-xl mb-0.5">{loc.icon}</span>
          <span>{loc.subtitle}</span>
        </button>
      ))}
    </nav>
  );
}
