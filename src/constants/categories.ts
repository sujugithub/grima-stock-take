import type { Category } from '../types';

export const DEFAULT_CATEGORIES: Category[] = [
  // FREEZER (Store Room) - Count in BOXES
  { id: 'ice-cream', name: 'Ice Cream', icon: '🍦', location: 'freezer', sortOrder: 1 },
  { id: 'frozen-meals', name: 'Frozen Meals', icon: '🍱', location: 'freezer', sortOrder: 2 },
  { id: 'frozen-vegetables', name: 'Frozen Vegetables', icon: '🥦', location: 'freezer', sortOrder: 3 },
  { id: 'frozen-chips', name: 'Chips & Fries', icon: '🍟', location: 'freezer', sortOrder: 4 },
  { id: 'frozen-meat', name: 'Frozen Meat', icon: '🥩', location: 'freezer', sortOrder: 5 },
  { id: 'frozen-seafood', name: 'Frozen Seafood', icon: '🦐', location: 'freezer', sortOrder: 6 },
  { id: 'frozen-pizza', name: 'Pizza', icon: '🍕', location: 'freezer', sortOrder: 7 },
  { id: 'frozen-desserts', name: 'Frozen Desserts', icon: '🍨', location: 'freezer', sortOrder: 8 },
  { id: 'frozen-pastry', name: 'Pastry & Dough', icon: '🥐', location: 'freezer', sortOrder: 9 },
  { id: 'frozen-other', name: 'Other Frozen', icon: '❄️', location: 'freezer', sortOrder: 10 },

  // SMALL COOL ROOM (Fridge) - Count in UNITS
  { id: 'milk', name: 'Milk', icon: '🥛', location: 'small_cool_room', sortOrder: 1 },
  { id: 'butter', name: 'Butter & Margarine', icon: '🧈', location: 'small_cool_room', sortOrder: 2 },
  { id: 'cheese', name: 'Cheese', icon: '🧀', location: 'small_cool_room', sortOrder: 3 },
  { id: 'yogurt', name: 'Yogurt', icon: '🥄', location: 'small_cool_room', sortOrder: 4 },
  { id: 'dips', name: 'Dips & Spreads', icon: '🫕', location: 'small_cool_room', sortOrder: 5 },
  { id: 'eggs', name: 'Eggs', icon: '🥚', location: 'small_cool_room', sortOrder: 6 },
  { id: 'cold-drinks', name: 'Cold Drinks', icon: '🧃', location: 'small_cool_room', sortOrder: 7 },
  { id: 'deli', name: 'Deli Meats', icon: '🥓', location: 'small_cool_room', sortOrder: 8 },
  { id: 'fresh-pasta', name: 'Fresh Pasta', icon: '🍝', location: 'small_cool_room', sortOrder: 9 },
  { id: 'cream', name: 'Cream & Custard', icon: '🍶', location: 'small_cool_room', sortOrder: 10 },
  { id: 'chilled-other', name: 'Other Chilled', icon: '🧊', location: 'small_cool_room', sortOrder: 11 },

  // SHOP FLOOR
  { id: 'shop-display', name: 'Shop Display', icon: '🏪', location: 'shop_floor', sortOrder: 1 },
];

export const LOCATIONS = [
  { id: 'freezer' as const, name: 'Freezer', subtitle: 'Store Room', icon: '🥶', defaultUnit: 'boxes' as const },
  { id: 'small_cool_room' as const, name: 'Small Cool Room', subtitle: 'Fridge', icon: '❄️', defaultUnit: 'units' as const },
  { id: 'shop_floor' as const, name: 'Shop Floor', subtitle: 'Display', icon: '🏪', defaultUnit: 'units' as const },
];
