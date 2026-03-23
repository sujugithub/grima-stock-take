import { DEFAULT_CATEGORIES, LOCATIONS } from '../constants/categories';
import type { LocationType } from '../types';

export function useCategories(location?: LocationType | 'all') {
  const categories = !location || location === 'all'
    ? DEFAULT_CATEGORIES
    : DEFAULT_CATEGORIES.filter((c) => c.location === location);

  return { categories, locations: LOCATIONS };
}
