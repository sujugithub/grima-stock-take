import { create } from 'zustand';
import type { LocationType, StockItem } from '../types';

interface UIStore {
  activeLocation: LocationType | 'all';
  activeCategory: string;
  searchQuery: string;
  showAddModal: boolean;
  editingItem: StockItem | null;
  setLocation: (location: LocationType | 'all') => void;
  setCategory: (category: string) => void;
  setSearch: (query: string) => void;
  openAddModal: () => void;
  closeAddModal: () => void;
  openEditModal: (item: StockItem) => void;
  closeEditModal: () => void;
}

export const useUIStore = create<UIStore>((set) => ({
  activeLocation: 'all',
  activeCategory: '',
  searchQuery: '',
  showAddModal: false,
  editingItem: null,

  setLocation: (location) => set({ activeLocation: location, activeCategory: '' }),
  setCategory: (category) => set({ activeCategory: category }),
  setSearch: (query) => set({ searchQuery: query }),
  openAddModal: () => set({ showAddModal: true }),
  closeAddModal: () => set({ showAddModal: false }),
  openEditModal: (item) => set({ editingItem: item }),
  closeEditModal: () => set({ editingItem: null }),
}));
