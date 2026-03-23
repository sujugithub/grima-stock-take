import { useCallback } from 'react';
import { useUIStore } from '../../store/uiStore';

export function SearchBar() {
  const { searchQuery, setSearch } = useUIStore();

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  }, [setSearch]);

  return (
    <div className="relative">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
      <input
        type="search"
        value={searchQuery}
        onChange={handleChange}
        placeholder="Search items..."
        className="w-full bg-white border border-gray-200 rounded-xl pl-9 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
      />
    </div>
  );
}
