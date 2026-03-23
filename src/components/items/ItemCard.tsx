import { useState, useRef } from 'react';
import type { StockItem } from '../../types';
import { LOCATIONS } from '../../constants/categories';
import { Counter } from '../common/Counter';
import { useItemStore } from '../../store/itemStore';
import { useUIStore } from '../../store/uiStore';

interface ItemCardProps {
  item: StockItem;
}

const locationColors: Record<string, string> = {
  freezer: 'bg-blue-100 text-blue-700',
  small_cool_room: 'bg-cyan-100 text-cyan-700',
  shop_floor: 'bg-amber-100 text-amber-700',
};

const SWIPE_THRESHOLD = 80;

export function ItemCard({ item }: ItemCardProps) {
  const { updateQuantity, deleteItem } = useItemStore();
  const openEditModal = useUIStore((s) => s.openEditModal);
  const location = LOCATIONS.find((l) => l.id === item.location);

  // Swipe-to-delete
  const [swipeX, setSwipeX] = useState(0);
  const [swiping, setSwiping] = useState(false);
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const isHorizontal = useRef<boolean | null>(null);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    isHorizontal.current = null;
    setSwiping(true);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    const dx = e.touches[0].clientX - touchStartX.current;
    const dy = e.touches[0].clientY - touchStartY.current;

    if (isHorizontal.current === null) {
      isHorizontal.current = Math.abs(dx) > Math.abs(dy);
    }
    if (!isHorizontal.current) {
      setSwipeX(0);
      return;
    }
    // Only allow left swipe
    const clamped = Math.min(0, Math.max(-SWIPE_THRESHOLD * 1.2, dx));
    setSwipeX(clamped);
  };

  const onTouchEnd = () => {
    setSwiping(false);
    if (swipeX < -SWIPE_THRESHOLD) {
      deleteItem(item.id);
    } else {
      setSwipeX(0);
    }
  };

  const revealed = swipeX < -SWIPE_THRESHOLD / 2;

  return (
    <div className="relative overflow-hidden rounded-2xl">
      {/* Delete background revealed on swipe */}
      <div className={`absolute inset-0 flex items-center justify-end pr-5 rounded-2xl transition-colors ${revealed ? 'bg-red-500' : 'bg-red-400'}`}>
        <span className="text-white text-xl">🗑️</span>
      </div>

      {/* Card */}
      <div
        className="relative bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
        style={{
          transform: `translateX(${swipeX}px)`,
          transition: swiping ? 'none' : 'transform 0.25s ease',
        }}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div className="flex justify-between items-start mb-2">
          <button
            className="flex-1 text-left touch-manipulation"
            onClick={() => openEditModal(item)}
          >
            <h3 className="font-semibold text-gray-900 leading-tight">{item.name}</h3>
            <p className="text-sm text-gray-500 mt-0.5">
              {item.category}{item.barcode ? ` • ${item.barcode}` : ''}
            </p>
          </button>
          <span className={`ml-2 px-2 py-1 rounded-lg text-xs font-medium shrink-0 ${locationColors[item.location]}`}>
            {location?.icon} {location?.subtitle}
          </span>
        </div>

        <div className="flex justify-between items-center mt-3">
          <Counter
            value={item.quantity}
            onChange={(qty) => updateQuantity(item.id, qty)}
            unit={item.unit}
          />
          <button
            onClick={() => deleteItem(item.id)}
            className="p-2 text-red-400 active:text-red-600 rounded-lg touch-manipulation"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
}
