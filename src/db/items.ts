import { db } from './database';
import type { StockItem, LocationType } from '../types';

export async function getAllItems(): Promise<StockItem[]> {
  return db.items.toArray();
}

export async function getItemsByLocation(location: LocationType): Promise<StockItem[]> {
  return db.items.where('location').equals(location).toArray();
}

export async function addItem(item: StockItem): Promise<void> {
  await db.items.add(item);
}

export async function updateItem(item: StockItem): Promise<void> {
  await db.items.put(item);
}

export async function deleteItem(id: string): Promise<void> {
  await db.items.delete(id);
}

export async function clearAllItems(): Promise<void> {
  await db.items.clear();
}
