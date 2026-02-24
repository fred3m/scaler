import type { CatalogItem, Category } from '../types/index.js';

let catalog: CatalogItem[] = [];
let loaded = false;

/** Load the catalog from the static JSON file */
export async function loadCatalog(): Promise<CatalogItem[]> {
  if (loaded) return catalog;
  const response = await fetch('/data/catalog.json');
  catalog = await response.json();
  loaded = true;
  return catalog;
}

/** Get the full catalog (must call loadCatalog first) */
export function getCatalog(): CatalogItem[] {
  return catalog;
}

/** Search catalog items by name (case-insensitive) */
export function searchCatalog(query: string): CatalogItem[] {
  const q = query.toLowerCase().trim();
  if (!q) return catalog;
  return catalog.filter(item =>
    item.name.toLowerCase().includes(q) ||
    (item.description?.toLowerCase().includes(q) ?? false)
  );
}

/** Filter catalog by category */
export function filterByCategory(category: Category): CatalogItem[] {
  return catalog.filter(item => item.category === category);
}

/** Get a catalog item by ID */
export function getCatalogItem(id: string): CatalogItem | undefined {
  return catalog.find(item => item.id === id);
}

/** Get catalog items grouped by category */
export function getCatalogByCategory(): Map<Category, CatalogItem[]> {
  const grouped = new Map<Category, CatalogItem[]>();
  for (const item of catalog) {
    const list = grouped.get(item.category) ?? [];
    list.push(item);
    grouped.set(item.category, list);
  }
  return grouped;
}
