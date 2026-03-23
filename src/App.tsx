import { useEffect, useState } from 'react';
import { useItemStore } from './store/itemStore';
import { useUIStore } from './store/uiStore';
import { Header } from './components/layout/Header';
import { BottomNav } from './components/layout/BottomNav';
import { PageContainer } from './components/layout/PageContainer';
import { ItemList } from './components/items/ItemList';
import { ItemForm } from './components/items/ItemForm';
import { QuickAddBar } from './components/items/QuickAddBar';
import { LocationFilter } from './components/filters/LocationFilter';
import { CategoryFilter } from './components/filters/CategoryFilter';
import { SearchBar } from './components/filters/SearchBar';
import { StatsBar } from './components/stats/StatsBar';
import { SummaryModal } from './components/stats/SummaryModal';

export default function App() {
  const loadItems = useItemStore((s) => s.loadItems);
  const { showAddModal, closeAddModal, editingItem, closeEditModal } = useUIStore();
  const [showSummary, setShowSummary] = useState(false);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  return (
    <div className="min-h-svh bg-slate-50">
      <Header />
      <PageContainer>
        <StatsBar onOpenSummary={() => setShowSummary(true)} />
        <QuickAddBar />
        <SearchBar />
        <LocationFilter />
        <CategoryFilter />
        <ItemList />
      </PageContainer>
      <BottomNav />

      {showAddModal && (
        <ItemForm onClose={closeAddModal} />
      )}
      {editingItem && (
        <ItemForm editItem={editingItem} onClose={closeEditModal} />
      )}
      {showSummary && (
        <SummaryModal onClose={() => setShowSummary(false)} />
      )}
    </div>
  );
}
