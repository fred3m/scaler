import type { CatalogItem, CustomSize, PresetDistance, UnitSystem } from '../types/index.js';
import { getSizeKm } from '../types/index.js';
import { computeScaleFactor } from '../utils/scaling.js';

type ScaleItem = CatalogItem | CustomSize | PresetDistance;

let referenceItem: ScaleItem | null = $state(null);
let scaleTarget: ScaleItem | null = $state(null);
let unitSystem: UnitSystem = $state('imperial');

const scaleFactor: number = $derived(
  referenceItem && scaleTarget ? computeScaleFactor(referenceItem, scaleTarget) : 0
);

const referenceSize: number = $derived(
  referenceItem ? getSizeKm(referenceItem) : 0
);

const targetSize: number = $derived(
  scaleTarget ? getSizeKm(scaleTarget) : 0
);

export function getScaleState() {
  return {
    get referenceItem() { return referenceItem; },
    get scaleTarget() { return scaleTarget; },
    get unitSystem() { return unitSystem; },
    get scaleFactor() { return scaleFactor; },
    get referenceSize() { return referenceSize; },
    get targetSize() { return targetSize; },

    setReference(item: ScaleItem) {
      referenceItem = item;
    },
    setScaleTarget(item: ScaleItem) {
      scaleTarget = item;
    },
    setUnitSystem(system: UnitSystem) {
      unitSystem = system;
    },
  };
}
