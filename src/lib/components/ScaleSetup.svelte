<script lang="ts">
  import { getScaleState } from '../stores/scale.svelte.js';
  import { isCatalogItem, isCustomSize, isPresetDistance } from '../types/index.js';
  import { formatSize, formatScaleFactor } from '../utils/format.js';
  import ItemSelector from './ItemSelector.svelte';

  const scale = getScaleState();

  function referenceName(): string {
    const ref = scale.referenceItem;
    if (!ref) return 'something';
    if (isCatalogItem(ref)) return ref.name;
    if (isCustomSize(ref)) return ref.label ?? `${ref.value} ${ref.unit.abbreviation}`;
    if (isPresetDistance(ref)) return ref.name;
    return 'something';
  }

  function targetName(): string {
    const t = scale.scaleTarget;
    if (!t) return 'something';
    if (isCatalogItem(t)) return t.name;
    if (isCustomSize(t)) return t.label ?? `${t.value} ${t.unit.abbreviation}`;
    if (isPresetDistance(t)) return t.name;
    return 'something';
  }
</script>

<section class="space-y-4">
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
    <!-- Reference Panel -->
    <div class="rounded-xl bg-cosmos-900 border border-cosmos-800 p-4 space-y-3">
      <div class="text-sm text-cosmos-400 font-medium uppercase tracking-wider">If this...</div>
      <ItemSelector onSelect={(item) => scale.setReference(item)} showDistances={true} />
      {#if scale.referenceItem}
        <div class="text-lg font-semibold text-cosmos-100">{referenceName()}</div>
        <div class="text-sm text-cosmos-400">
          Real size: {formatSize(scale.referenceSize, scale.unitSystem)}
        </div>
      {:else}
        <div class="text-cosmos-500 text-sm italic">Select a reference object</div>
      {/if}
    </div>

    <!-- Target Panel -->
    <div class="rounded-xl bg-cosmos-900 border border-cosmos-800 p-4 space-y-3">
      <div class="text-sm text-cosmos-400 font-medium uppercase tracking-wider">Were this size...</div>
      <ItemSelector onSelect={(item) => scale.setScaleTarget(item)} />
      {#if scale.scaleTarget}
        <div class="text-lg font-semibold text-cosmos-100">{targetName()}</div>
        <div class="text-sm text-cosmos-400">
          Size: {formatSize(scale.targetSize, scale.unitSystem)}
        </div>
      {:else}
        <div class="text-cosmos-500 text-sm italic">Select a target size</div>
      {/if}
    </div>
  </div>

  <!-- Scale Factor -->
  {#if scale.scaleFactor !== 0}
    <div class="text-center py-2">
      <span class="text-cosmos-400 text-sm">Scale factor: </span>
      <span class="text-accent font-mono font-bold text-lg">{formatScaleFactor(scale.scaleFactor)}</span>
    </div>
  {/if}
</section>
