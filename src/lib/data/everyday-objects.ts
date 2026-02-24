import type { CatalogItem } from '../types/index.js';

/** Get everyday objects from the full catalog for comparison matching */
export function getEverydayObjects(catalog: CatalogItem[]): CatalogItem[] {
  return catalog
    .filter(item => item.category === 'everyday')
    .sort((a, b) => a.size_km - b.size_km);
}
