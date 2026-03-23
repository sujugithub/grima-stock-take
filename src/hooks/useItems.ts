import { useItemStore } from '../store/itemStore';

export function useItems() {
  return useItemStore((s) => ({
    items: s.items,
    loading: s.loading,
    addItem: s.addItem,
    updateItem: s.updateItem,
    updateQuantity: s.updateQuantity,
    deleteItem: s.deleteItem,
    getFilteredItems: s.getFilteredItems,
  }));
}
