import type { CatalogItem } from '../types/index.js';

const MATCH_THRESHOLD = 1.5;

let everydayObjects: CatalogItem[] = [];

/** Initialize the matcher with a list of everyday objects */
export function initMatcher(objects: CatalogItem[]): void {
  everydayObjects = objects.filter(o => o.category === 'everyday').sort((a, b) => a.size_km - b.size_km);
}

/** Find the everyday object nearest in size to the given scaled size */
export function findNearestMatch(scaledSize_km: number): CatalogItem | undefined {
  if (everydayObjects.length === 0 || scaledSize_km <= 0) return undefined;

  let bestObj: CatalogItem | undefined;
  let bestRatio = Infinity;

  for (const obj of everydayObjects) {
    const ratio = Math.max(scaledSize_km / obj.size_km, obj.size_km / scaledSize_km);
    if (ratio < bestRatio) {
      bestRatio = ratio;
      bestObj = obj;
    }
  }

  if (bestRatio > MATCH_THRESHOLD) return undefined;
  return bestObj;
}
