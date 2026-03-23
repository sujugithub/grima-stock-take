import { useState, useRef } from 'react';
import { useItemStore } from '../../store/itemStore';
import { useUIStore } from '../../store/uiStore';
import { DEFAULT_CATEGORIES, LOCATIONS } from '../../constants/categories';
import type { LocationType, CountUnit } from '../../types';
import { BarcodeScanner } from './BarcodeScanner';

export function QuickAddBar() {
  const [name, setName] = useState('');
  const [showScanner, setShowScanner] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const addItem = useItemStore((s) => s.addItem);
  const activeLocation = useUIStore((s) => s.activeLocation);

  const location: LocationType =
    activeLocation === 'all' ? 'freezer' : (activeLocation as LocationType);

  const defaultUnit = (LOCATIONS.find((l) => l.id === location)?.defaultUnit ?? 'units') as CountUnit;
  const defaultCategory = DEFAULT_CATEGORIES.find((c) => c.location === location)?.name ?? '';

  const handleAdd = async () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    await addItem({
      name: trimmed,
      location,
      category: defaultCategory,
      quantity: 1,
      unit: defaultUnit,
    });
    setName('');
    inputRef.current?.focus();
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleAdd();
  };

  const handleBarcodeDetect = async (barcode: string) => {
    await addItem({
      name: `Item ${barcode}`,
      barcode,
      location,
      category: defaultCategory,
      quantity: 1,
      unit: defaultUnit,
    });
  };

  return (
    <>
      <div className="flex gap-2">
        <div className="flex-1 flex items-center bg-white border border-gray-200 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-emerald-500">
          <input
            ref={inputRef}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Quick add item name..."
            className="flex-1 px-4 py-3 text-sm focus:outline-none"
          />
          {name && (
            <button
              onClick={() => setName('')}
              className="px-3 text-gray-400 touch-manipulation"
            >
              ✕
            </button>
          )}
        </div>

        <button
          onClick={() => setShowScanner(true)}
          className="w-12 h-12 bg-white border border-gray-200 rounded-xl flex items-center justify-center text-xl touch-manipulation active:bg-gray-50"
          title="Scan barcode"
        >
          📷
        </button>

        <button
          onClick={handleAdd}
          disabled={!name.trim()}
          className="w-12 h-12 bg-emerald-600 text-white rounded-xl flex items-center justify-center text-xl font-bold touch-manipulation active:bg-emerald-700 disabled:opacity-40"
        >
          +
        </button>
      </div>

      {showScanner && (
        <BarcodeScanner
          onDetect={handleBarcodeDetect}
          onClose={() => setShowScanner(false)}
        />
      )}
    </>
  );
}
