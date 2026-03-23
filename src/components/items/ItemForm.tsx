import { useState } from 'react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { useItemStore } from '../../store/itemStore';
import { DEFAULT_CATEGORIES, LOCATIONS } from '../../constants/categories';
import type { CountUnit, LocationType, StockItem } from '../../types';

const UNITS: CountUnit[] = ['boxes', 'units', 'cartons', 'bags', 'bottles', 'packs'];

function getDefaultUnit(location: LocationType): CountUnit {
  const loc = LOCATIONS.find((l) => l.id === location);
  return (loc?.defaultUnit ?? 'units') as CountUnit;
}

interface ItemFormProps {
  editItem?: StockItem | null;
  onClose: () => void;
}

export function ItemForm({ editItem, onClose }: ItemFormProps) {
  const { addItem, updateItem } = useItemStore();
  const [name, setName] = useState(editItem?.name ?? '');
  const [location, setLocation] = useState<LocationType>(editItem?.location ?? 'freezer');
  const [category, setCategory] = useState(editItem?.category ?? DEFAULT_CATEGORIES[0].name);
  const [quantity, setQuantity] = useState(editItem?.quantity ?? 0);
  const [unit, setUnit] = useState<CountUnit>(editItem?.unit ?? getDefaultUnit('freezer'));
  const [barcode, setBarcode] = useState(editItem?.barcode ?? '');
  const [notes, setNotes] = useState(editItem?.notes ?? '');

  const categoriesForLocation = DEFAULT_CATEGORIES.filter((c) => c.location === location);

  const handleLocationChange = (loc: LocationType) => {
    setLocation(loc);
    setUnit(getDefaultUnit(loc));
    const cats = DEFAULT_CATEGORIES.filter((c) => c.location === loc);
    if (cats.length > 0) setCategory(cats[0].name);
  };

  const handleSubmit = async () => {
    if (!name.trim()) return;
    if (editItem) {
      await updateItem({ ...editItem, name, location, category, quantity, unit, barcode: barcode || undefined, notes: notes || undefined });
    } else {
      await addItem({ name, location, category, quantity, unit, barcode: barcode || undefined, notes: notes || undefined });
    }
    onClose();
  };

  return (
    <Modal title={editItem ? 'Edit Item' : 'Add Item'} onClose={onClose}>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Item Name *</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Peters Ice Cream 4L"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-emerald-500"
            autoFocus
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
          <div className="flex gap-2">
            {LOCATIONS.map((loc) => (
              <button
                key={loc.id}
                onClick={() => handleLocationChange(loc.id)}
                className={`flex-1 py-2.5 rounded-xl text-sm font-medium border touch-manipulation ${
                  location === loc.id
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-gray-50 text-gray-600 border-gray-200'
                }`}
              >
                {loc.icon} {loc.subtitle}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
          >
            {categoriesForLocation.map((cat) => (
              <option key={cat.id} value={cat.name}>
                {cat.icon} {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex gap-3">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(0, parseInt(e.target.value) || 0))}
              min={0}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">Unit</label>
            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value as CountUnit)}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
            >
              {UNITS.map((u) => (
                <option key={u} value={u}>{u}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Barcode / SKU (optional)</label>
          <input
            type="text"
            value={barcode}
            onChange={(e) => setBarcode(e.target.value)}
            placeholder="Scan or type barcode"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Notes (optional)</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={2}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
          />
        </div>

        <div className="flex gap-3 pt-2">
          <Button variant="secondary" onClick={onClose} className="flex-1">Cancel</Button>
          <Button onClick={handleSubmit} className="flex-1" disabled={!name.trim()}>
            {editItem ? 'Save Changes' : 'Add Item'}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
