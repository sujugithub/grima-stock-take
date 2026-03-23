import { useItemStore } from '../../store/itemStore';
import { useUIStore } from '../../store/uiStore';

interface StatsBarProps {
  onOpenSummary: () => void;
}

export function StatsBar({ onOpenSummary }: StatsBarProps) {
  const items = useItemStore((s) => s.items);
  const activeLocation = useUIStore((s) => s.activeLocation);

  const visibleItems = activeLocation === 'all'
    ? items
    : items.filter((i) => i.location === activeLocation);

  const totalQty = visibleItems.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <button
      onClick={onOpenSummary}
      className="w-full bg-white border border-gray-200 rounded-2xl px-4 py-3 flex items-center justify-between touch-manipulation active:bg-gray-50"
    >
      <div className="flex gap-4 text-left">
        <div>
          <div className="text-lg font-bold text-gray-900 leading-none">{visibleItems.length}</div>
          <div className="text-xs text-gray-500 mt-0.5">items</div>
        </div>
        <div className="w-px bg-gray-200" />
        <div>
          <div className="text-lg font-bold text-gray-900 leading-none">{totalQty}</div>
          <div className="text-xs text-gray-500 mt-0.5">qty</div>
        </div>
      </div>
      <div className="text-xs text-emerald-600 font-medium flex items-center gap-1">
        View Summary <span>›</span>
      </div>
    </button>
  );
}
