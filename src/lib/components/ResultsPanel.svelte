<script lang="ts">
  import { getResultsState } from '../stores/results.svelte.js';
  import ResultCard from './ResultCard.svelte';
  import ItemSelector from './ItemSelector.svelte';
  import type { CatalogItem, CustomSize, PresetDistance } from '../types/index.js';

  const results = getResultsState();
  let showAddSelector = $state(false);

  function handleAdd(item: CatalogItem | CustomSize | PresetDistance) {
    results.addItem(item);
    showAddSelector = false;
  }
</script>

<section class="space-y-4">
  <div class="flex items-center justify-between">
    <h2 class="text-lg font-semibold text-cosmos-200">Scaled Results</h2>
    <button
      class="px-4 py-1.5 text-sm rounded-lg bg-accent text-white hover:bg-accent-hover transition-colors"
      onclick={() => { showAddSelector = !showAddSelector; }}
    >
      + Add Item
    </button>
  </div>

  {#if showAddSelector}
    <div class="max-w-sm">
      <ItemSelector onSelect={handleAdd} showDistances={true} />
    </div>
  {/if}

  {#if results.scaledResults.length === 0}
    <div class="text-center py-12 text-cosmos-500">
      <p class="text-lg">No items yet</p>
      <p class="text-sm mt-1">Add items to see them scaled</p>
    </div>
  {:else}
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {#each results.scaledResults as result, index}
        <ResultCard {result} onRemove={() => results.removeItem(index)} />
      {/each}
    </div>
  {/if}
</section>
