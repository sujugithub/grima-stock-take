import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { CategoryBreakdown } from './CategoryBreakdown';
import { useItemStore } from '../../store/itemStore';
import { downloadCSV } from '../../utils/export';
import { shareStockSummary } from '../../utils/share';
import { formatDate } from '../../utils/format';

interface SummaryModalProps {
  onClose: () => void;
}

export function SummaryModal({ onClose }: SummaryModalProps) {
  const items = useItemStore((s) => s.items);

  const totalItems = items.length;
  const totalQty = items.reduce((sum, i) => sum + i.quantity, 0);
  const freezerQty = items.filter((i) => i.location === 'freezer').reduce((sum, i) => sum + i.quantity, 0);
  const coolRoomQty = items.filter((i) => i.location === 'small_cool_room').reduce((sum, i) => sum + i.quantity, 0);
  const shopFloorQty = items.filter((i) => i.location === 'shop_floor').reduce((sum, i) => sum + i.quantity, 0);

  return (
    <Modal title="Stock Take Summary" onClose={onClose}>
      <div className="space-y-4">
        <p className="text-xs text-gray-400">{formatDate(new Date())}</p>

        {/* Totals */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-emerald-50 rounded-2xl p-3 text-center">
            <div className="text-2xl font-bold text-emerald-700">{totalItems}</div>
            <div className="text-xs text-emerald-600 mt-0.5">Items Counted</div>
          </div>
          <div className="bg-emerald-50 rounded-2xl p-3 text-center">
            <div className="text-2xl font-bold text-emerald-700">{totalQty}</div>
            <div className="text-xs text-emerald-600 mt-0.5">Total Qty</div>
          </div>
          <div className="bg-blue-50 rounded-2xl p-3 text-center">
            <div className="text-2xl font-bold text-blue-700">{freezerQty}</div>
            <div className="text-xs text-blue-600 mt-0.5">🥶 Freezer boxes</div>
          </div>
          <div className="bg-cyan-50 rounded-2xl p-3 text-center">
            <div className="text-2xl font-bold text-cyan-700">{coolRoomQty}</div>
            <div className="text-xs text-cyan-600 mt-0.5">❄️ Cool Room units</div>
          </div>
          {shopFloorQty > 0 && (
            <div className="col-span-2 bg-amber-50 rounded-2xl p-3 text-center">
              <div className="text-2xl font-bold text-amber-700">{shopFloorQty}</div>
              <div className="text-xs text-amber-600 mt-0.5">🏪 Shop Floor units</div>
            </div>
          )}
        </div>

        {/* Category breakdown */}
        {items.length > 0 && (
          <div>
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">By Category</h3>
            <CategoryBreakdown items={items} />
          </div>
        )}

        {items.length === 0 && (
          <p className="text-center text-gray-400 py-4">No items counted yet.</p>
        )}

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          <Button variant="secondary" onClick={() => shareStockSummary(items)} className="flex-1">
            📤 Share
          </Button>
          <Button onClick={() => downloadCSV(items)} className="flex-1" disabled={items.length === 0}>
            📥 Export CSV
          </Button>
        </div>
      </div>
    </Modal>
  );
}
