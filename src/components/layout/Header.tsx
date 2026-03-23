import { useUIStore } from '../../store/uiStore';
import { useItemStore } from '../../store/itemStore';

export function Header() {
  const openAddModal = useUIStore((s) => s.openAddModal);
  const items = useItemStore((s) => s.items);
  const total = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <header className="bg-emerald-600 text-white px-4 pt-12 pb-4 sticky top-0 z-10">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-xl font-bold leading-tight">Grima Brothers</h1>
          <p className="text-emerald-100 text-sm">Stock Take</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold">{total}</div>
          <div className="text-emerald-100 text-xs">total qty</div>
        </div>
      </div>
      <div className="flex justify-between items-center mt-3 text-sm text-emerald-100">
        <span>{items.length} items counted</span>
        <button
          onClick={openAddModal}
          className="bg-white text-emerald-700 px-4 py-2 rounded-xl font-semibold text-sm touch-manipulation active:scale-95 transition-transform"
        >
          + Add Item
        </button>
      </div>
    </header>
  );
}
