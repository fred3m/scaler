<script lang="ts">
  import type { CatalogItem, CustomSize, PresetDistance, Category, Unit } from '../types/index.js';
  import { getCatalog, getCatalogByCategory } from '../data/catalog.js';
  import { getPresetDistances } from '../data/distances.js';
  import { units } from '../data/units.js';
  import { formatSize } from '../utils/format.js';
  import { getScaleState } from '../stores/scale.svelte.js';
  import { categoryLabel } from './categoryHelpers.js';

  interface Props {
    onSelect: (item: CatalogItem | CustomSize | PresetDistance) => void;
    showDistances?: boolean;
  }

  let { onSelect, showDistances = false }: Props = $props();

  const scale = getScaleState();

  type Tab = 'object' | 'custom' | 'distance';
  let activeTab: Tab = $state('object');
  let searchQuery = $state('');
  let isOpen = $state(false);

  // Custom size inputs
  let customValue: number | null = $state(null);
  let customUnitId = $state('in');
  let customLabel = $state('');

  // Category order for display
  const categoryOrder: Category[] = [
    'star', 'planet', 'dwarf-planet', 'moon', 'asteroid', 'comet',
    'galaxy', 'nebula', 'structure', 'geographic', 'everyday', 'microscopic',
  ];

  const filteredCatalog = $derived.by(() => {
    const catalog = getCatalog();
    if (!searchQuery.trim()) return catalog;
    const q = searchQuery.toLowerCase();
    return catalog.filter(item =>
      item.name.toLowerCase().includes(q) ||
      (item.description?.toLowerCase().includes(q) ?? false)
    );
  });

  const groupedCatalog = $derived.by(() => {
    const groups = new Map<Category, CatalogItem[]>();
    for (const item of filteredCatalog) {
      const list = groups.get(item.category) ?? [];
      list.push(item);
      groups.set(item.category, list);
    }
    return groups;
  });

  function selectObject(item: CatalogItem) {
    onSelect(item);
    isOpen = false;
    searchQuery = '';
  }

  function selectCustom() {
    if (customValue === null || customValue <= 0) return;
    const unit = units.find(u => u.id === customUnitId);
    if (!unit) return;
    const custom: CustomSize = {
      label: customLabel || `${customValue} ${unit.abbreviation}`,
      value: customValue,
      unit,
      size_km: customValue * unit.toKm,
    };
    onSelect(custom);
    isOpen = false;
  }

  function selectDistance(dist: PresetDistance) {
    onSelect(dist);
    isOpen = false;
  }

  // Filter units based on common ones for manual input
  const inputUnits = units.filter(u =>
    ['mm', 'cm', 'm', 'km', 'in', 'ft', 'yd', 'mi', 'au', 'ly'].includes(u.id)
  );
</script>

<div class="relative">
  <button
    class="w-full px-4 py-2 text-left rounded-lg bg-cosmos-800 border border-cosmos-700
           hover:border-cosmos-500 transition-colors text-cosmos-100"
    onclick={() => { isOpen = !isOpen; }}
  >
    Select item...
  </button>

  {#if isOpen}
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div
      class="fixed inset-0 z-40"
      onclick={() => { isOpen = false; }}
      onkeydown={(e) => { if (e.key === 'Escape') isOpen = false; }}
    ></div>

    <div class="absolute z-50 top-full left-0 right-0 mt-1 rounded-lg bg-cosmos-800 border border-cosmos-700 shadow-xl max-h-96 overflow-hidden flex flex-col min-w-64">
      <!-- Tabs -->
      <div class="flex border-b border-cosmos-700">
        <button
          class="flex-1 px-3 py-2 text-sm transition-colors {activeTab === 'object'
            ? 'text-accent border-b-2 border-accent'
            : 'text-cosmos-400 hover:text-cosmos-200'}"
          onclick={() => { activeTab = 'object'; }}
        >
          Object
        </button>
        <button
          class="flex-1 px-3 py-2 text-sm transition-colors {activeTab === 'custom'
            ? 'text-accent border-b-2 border-accent'
            : 'text-cosmos-400 hover:text-cosmos-200'}"
          onclick={() => { activeTab = 'custom'; }}
        >
          Custom Size
        </button>
        {#if showDistances}
          <button
            class="flex-1 px-3 py-2 text-sm transition-colors {activeTab === 'distance'
              ? 'text-accent border-b-2 border-accent'
              : 'text-cosmos-400 hover:text-cosmos-200'}"
            onclick={() => { activeTab = 'distance'; }}
          >
            Distance
          </button>
        {/if}
      </div>

      {#if activeTab === 'object'}
        <!-- Search -->
        <div class="p-2 border-b border-cosmos-700">
          <input
            type="text"
            placeholder="Search objects..."
            bind:value={searchQuery}
            class="w-full px-3 py-1.5 text-sm rounded-md bg-cosmos-900 border border-cosmos-700
                   text-cosmos-100 placeholder-cosmos-500 focus:border-accent focus:outline-none"
          />
        </div>

        <!-- Results -->
        <div class="overflow-y-auto flex-1">
          {#each categoryOrder as cat}
            {#if groupedCatalog.has(cat)}
              <div class="px-2 py-1">
                <div class="text-xs font-semibold text-cosmos-400 uppercase tracking-wider px-2 py-1">
                  {categoryLabel(cat)}
                </div>
                {#each groupedCatalog.get(cat) ?? [] as item}
                  <button
                    class="w-full text-left px-2 py-1.5 rounded-md text-sm hover:bg-cosmos-700 transition-colors flex justify-between items-center"
                    onclick={() => selectObject(item)}
                  >
                    <span class="text-cosmos-100">{item.name}</span>
                    <span class="text-cosmos-400 text-xs">{formatSize(item.size_km, scale.unitSystem)}</span>
                  </button>
                {/each}
              </div>
            {/if}
          {/each}
        </div>

      {:else if activeTab === 'custom'}
        <div class="p-3 space-y-3">
          <div>
            <label class="block text-xs text-cosmos-400 mb-1" for="custom-label">Label (optional)</label>
            <input
              id="custom-label"
              type="text"
              placeholder="e.g., My house"
              bind:value={customLabel}
              class="w-full px-3 py-1.5 text-sm rounded-md bg-cosmos-900 border border-cosmos-700
                     text-cosmos-100 placeholder-cosmos-500 focus:border-accent focus:outline-none"
            />
          </div>
          <div class="flex gap-2">
            <div class="flex-1">
              <label class="block text-xs text-cosmos-400 mb-1" for="custom-size">Size</label>
              <input
                id="custom-size"
                type="number"
                placeholder="0"
                bind:value={customValue}
                min="0"
                step="any"
                class="w-full px-3 py-1.5 text-sm rounded-md bg-cosmos-900 border border-cosmos-700
                       text-cosmos-100 placeholder-cosmos-500 focus:border-accent focus:outline-none"
              />
            </div>
            <div class="w-24">
              <label class="block text-xs text-cosmos-400 mb-1" for="custom-unit">Unit</label>
              <select
                id="custom-unit"
                bind:value={customUnitId}
                class="w-full px-2 py-1.5 text-sm rounded-md bg-cosmos-900 border border-cosmos-700
                       text-cosmos-100 focus:border-accent focus:outline-none"
              >
                {#each inputUnits as unit}
                  <option value={unit.id}>{unit.abbreviation}</option>
                {/each}
              </select>
            </div>
          </div>
          <button
            class="w-full px-4 py-2 rounded-md bg-accent text-white text-sm font-medium
                   hover:bg-accent-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            onclick={selectCustom}
            disabled={!customValue || customValue <= 0}
          >
            Apply
          </button>
        </div>

      {:else if activeTab === 'distance'}
        <div class="overflow-y-auto flex-1">
          {#each getPresetDistances() as dist}
            <button
              class="w-full text-left px-3 py-2 text-sm hover:bg-cosmos-700 transition-colors flex justify-between items-center"
              onclick={() => selectDistance(dist)}
            >
              <span class="text-cosmos-100">{dist.name}</span>
              <span class="text-cosmos-400 text-xs">{formatSize(dist.distance_km, scale.unitSystem)}</span>
            </button>
          {/each}
        </div>
      {/if}
    </div>
  {/if}
</div>
