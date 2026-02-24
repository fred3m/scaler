import { getSizeKm } from '../types/index.js';
import type { CatalogItem, CustomSize, PresetDistance } from '../types/index.js';

export type ScaleItem = CatalogItem | CustomSize | PresetDistance;

/** Compute the scale factor: how many km in reality = 1 km at scale */
export function computeScaleFactor(reference: ScaleItem, target: ScaleItem): number {
  const refSize = getSizeKm(reference);
  const targetSize = getSizeKm(target);
  if (refSize === 0) return 0;
  return targetSize / refSize;
}

/** Apply a scale factor to a size in km */
export function applyScale(size_km: number, scaleFactor: number): number {
  return size_km * scaleFactor;
}
