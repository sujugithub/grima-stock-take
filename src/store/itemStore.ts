import { create } from 'zustand';
import type { StockItem, LocationType } from '../types';
import { getAllItems, addItem, updateItem, deleteItem } from '../db/items';
import { v4 as uuidv4 } from 'uuid';

interface ItemStore {
  items: StockItem[];
  loading: boolean;
  loadItems: () => Promise<void>;
  addItem: (data: Omit<StockItem, 'id' | 'createdAt' | 'updatedAt' | 'lastCounted'>) => Promise<void>;
  updateItem: (item: StockItem) => Promise<void>;
  updateQuantity: (id: string, quantity: number) => Promise<void>;
  deleteItem: (id: string) => Promise<void>;
  getFilteredItems: (location: LocationType | 'all', category: string, search: string) => StockItem[];
}

export const useItemStore = create<ItemStore>((set, get) => ({
  items: [],
  loading: false,

  loadItems: async () => {
    set({ loading: true });
    const items = await getAllItems();
    set({ items, loading: false });
  },

  addItem: async (data) => {
    const now = new Date();
    const item: StockItem = {
      ...data,
      id: uuidv4(),
      createdAt: now,
      updatedAt: now,
      lastCounted: now,
    };
    await addItem(item);
    set((state) => ({ items: [...state.items, item] }));
  },

  updateItem: async (item) => {
    const updated = { ...item, updatedAt: new Date() };
    await updateItem(updated);
    set((state) => ({
      items: state.items.map((i) => (i.id === updated.id ? updated : i)),
    }));
  },

  updateQuantity: async (id, quantity) => {
    const item = get().items.find((i) => i.id === id);
    if (!item) return;
    const updated = { ...item, quantity, updatedAt: new Date(), lastCounted: new Date() };
    await updateItem(updated);
    set((state) => ({
      items: state.items.map((i) => (i.id === id ? updated : i)),
    }));
  },

  deleteItem: async (id) => {
    await deleteItem(id);
    set((state) => ({ items: state.items.filter((i) => i.id !== id) }));
  },

  getFilteredItems: (location, category, search) => {
    const { items } = get();
    return items
      .filter((item) => location === 'all' || item.location === location)
      .filter((item) => !category || item.category === category)
      .filter((item) => !search || item.name.toLowerCase().includes(search.toLowerCase()))
      .sort((a, b) => a.name.localeCompare(b.name));
  },
}));
