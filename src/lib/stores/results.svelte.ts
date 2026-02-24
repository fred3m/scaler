import type { CatalogItem, CustomSize, PresetDistance, ScaledResult } from '../types/index.js';
import { getSizeKm } from '../types/index.js';
import { applyScale } from '../utils/scaling.js';
import { bestUnit } from '../utils/format.js';
import { findNearestMatch } from '../utils/matching.js';
import { getScaleState } from './scale.svelte.js';

type ResultItem = CatalogItem | CustomSize | PresetDistance;

let items: ResultItem[] = $state([]);

const scale = getScaleState();

const scaledResults: ScaledResult[] = $derived(
  items.map(item => {
    const size_km = getSizeKm(item);
    const scaledSize_km = applyScale(size_km, scale.scaleFactor);
    const displaySize = bestUnit(scaledSize_km, scale.unitSystem);
    const comparableObject = findNearestMatch(scaledSize_km);
    return { item, scaledSize_km, displaySize, comparableObject };
  })
);

export function getResultsState() {
  return {
    get items() { return items; },
    get scaledResults() { return scaledResults; },

    addItem(item: ResultItem) {
      // Avoid duplicates by checking id
      const id = 'id' in item ? item.id : undefined;
      if (id && items.some(i => 'id' in i && i.id === id)) return;
      items = [...items, item];
    },

    removeItem(index: number) {
      items = items.filter((_, i) => i !== index);
    },

    clear() {
      items = [];
    },

    loadItems(newItems: ResultItem[]) {
      items = [...newItems];
    },
  };
}
