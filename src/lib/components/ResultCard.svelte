<script lang="ts">
  import type { ScaledResult } from '../types/index.js';
  import { isCatalogItem, isCustomSize, isPresetDistance } from '../types/index.js';
  import { formatNumber } from '../utils/format.js';
  import { categoryBgClass } from './categoryHelpers.js';
  import type { Category } from '../types/index.js';

  interface Props {
    result: ScaledResult;
    onRemove: () => void;
  }

  let { result, onRemove }: Props = $props();

  const name = $derived.by(() => {
    const item = result.item;
    if (isCatalogItem(item)) return item.name;
    if (isCustomSize(item)) return item.label ?? `${item.value} ${item.unit.abbreviation}`;
    if (isPresetDistance(item)) return item.name;
    return 'Unknown';
  });

  const category: Category | null = $derived(
    isCatalogItem(result.item) ? result.item.category : null
  );

  const realSizeDisplay = $derived.by(() => {
    const item = result.item;
    if (isCatalogItem(item)) return `${formatNumber(item.size_km)} km`;
    if (isCustomSize(item)) return `${item.value} ${item.unit.abbreviation}`;
    if (isPresetDistance(item)) return `${formatNumber(item.distance_km)} km`;
    return '';
  });
</script>

<div class="group relative rounded-xl bg-cosmos-900 border border-cosmos-800 p-4 hover:border-cosmos-600 transition-all">
  <!-- Remove button -->
  <button
    class="absolute top-2 right-2 w-6 h-6 rounded-full bg-cosmos-800 text-cosmos-500
           opacity-0 group-hover:opacity-100 hover:bg-red-900 hover:text-red-400
           transition-all flex items-center justify-center text-xs"
    onclick={onRemove}
    aria-label="Remove item"
  >
    &times;
  </button>

  <!-- Placeholder image -->
  <div class="w-16 h-16 mx-auto mb-3 rounded-full flex items-center justify-center text-2xl {category ? categoryBgClass(category) : 'bg-cosmos-700'} bg-opacity-20">
    <div class="w-10 h-10 rounded-full {category ? categoryBgClass(category) : 'bg-cosmos-600'} opacity-60"></div>
  </div>

  <!-- Name -->
  <h3 class="text-sm font-semibold text-cosmos-100 text-center truncate">{name}</h3>

  <!-- Real size -->
  <div class="text-xs text-cosmos-500 text-center mt-1">
    {realSizeDisplay}
  </div>

  <!-- Scaled size -->
  <div class="text-center mt-2">
    <span class="text-lg font-bold text-accent">
      {formatNumber(result.displaySize.value)}
    </span>
    <span class="text-sm text-cosmos-300 ml-1">{result.displaySize.unit}</span>
  </div>

  <!-- Comparable object -->
  {#if result.comparableObject}
    <div class="text-xs text-cat-everyday text-center mt-1.5">
      ~ a {result.comparableObject.name.toLowerCase()}
    </div>
  {/if}
</div>
