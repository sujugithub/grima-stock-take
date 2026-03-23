import { useUIStore } from '../store/uiStore';

export function useFilters() {
  return useUIStore((s) => ({
    activeLocation: s.activeLocation,
    activeCategory: s.activeCategory,
    searchQuery: s.searchQuery,
    setLocation: s.setLocation,
    setCategory: s.setCategory,
    setSearch: s.setSearch,
  }));
}
