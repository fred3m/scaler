export type Category =
  | 'star'
  | 'planet'
  | 'dwarf-planet'
  | 'moon'
  | 'asteroid'
  | 'comet'
  | 'galaxy'
  | 'nebula'
  | 'everyday'
  | 'geographic'
  | 'microscopic'
  | 'structure';

export type DistanceCategory =
  | 'solar-system'
  | 'stellar'
  | 'galactic'
  | 'intergalactic'
  | 'terrestrial';

export type UnitSystem = 'metric' | 'imperial' | 'scientific';

export interface CatalogItem {
  id: string;
  name: string;
  category: Category;
  size_km: number;
  description?: string;
  image?: string;
  source?: string;
}

export interface PresetDistance {
  id: string;
  name: string;
  from: string;
  to: string;
  distance_km: number;
  category: DistanceCategory;
}

export interface Unit {
  id: string;
  name: string;
  abbreviation: string;
  toKm: number;
  system: UnitSystem;
}

export interface CustomSize {
  label?: string;
  value: number;
  unit: Unit;
  size_km: number;
}

export interface ScaledResult {
  item: CatalogItem | CustomSize | PresetDistance;
  scaledSize_km: number;
  displaySize: { value: number; unit: string };
  comparableObject?: CatalogItem;
}

// Type guards
export function isCatalogItem(item: CatalogItem | CustomSize | PresetDistance): item is CatalogItem {
  return 'category' in item && 'id' in item && 'name' in item && !('from' in item);
}

export function isCustomSize(item: CatalogItem | CustomSize | PresetDistance): item is CustomSize {
  return 'unit' in item && 'value' in item;
}

export function isPresetDistance(item: CatalogItem | CustomSize | PresetDistance): item is PresetDistance {
  return 'from' in item && 'to' in item && 'distance_km' in item;
}

/** Get the size in km for any item type */
export function getSizeKm(item: CatalogItem | CustomSize | PresetDistance): number {
  if (isPresetDistance(item)) {
    return item.distance_km;
  }
  return item.size_km;
}
