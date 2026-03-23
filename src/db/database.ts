import Dexie, { type Table } from 'dexie';
import type { StockItem, Category, StockTakeSession } from '../types';
import { DEFAULT_CATEGORIES } from '../constants/categories';

export class GrimaDatabase extends Dexie {
  items!: Table<StockItem>;
  categories!: Table<Category>;
  sessions!: Table<StockTakeSession>;

  constructor() {
    super('GrimaStockDB');

    this.version(1).stores({
      items: 'id, name, barcode, category, location, lastCounted',
      categories: 'id, location, sortOrder',
      sessions: 'id, startedAt',
    });
  }
}

export const db = new GrimaDatabase();

db.on('populate', () => {
  db.categories.bulkAdd(DEFAULT_CATEGORIES);
});
