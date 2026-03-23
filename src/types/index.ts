export type LocationType = 'freezer' | 'small_cool_room' | 'shop_floor';

export type CountUnit = 'boxes' | 'units' | 'cartons' | 'bags' | 'bottles' | 'packs';

export interface StockItem {
  id: string;
  name: string;
  barcode?: string;
  quantity: number;
  unit: CountUnit;
  category: string;
  location: LocationType;
  expectedQty?: number;
  notes?: string;
  lastCounted: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  location: LocationType;
  sortOrder: number;
}

export interface StockTakeSession {
  id: string;
  name: string;
  startedAt: Date;
  completedAt?: Date;
  itemCount: number;
  totalQuantity: number;
}
