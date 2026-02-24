<script lang="ts">
  import { loadCatalog, getCatalogItem } from './lib/data/catalog.js';
  import { initMatcher } from './lib/utils/matching.js';
  import { getEverydayObjects } from './lib/data/everyday-objects.js';
  import { getScaleState } from './lib/stores/scale.svelte.js';
  import { getResultsState } from './lib/stores/results.svelte.js';
  import { units } from './lib/data/units.js';
  import type { CustomSize } from './lib/types/index.js';
  import Header from './lib/components/Header.svelte';
  import ScaleSetup from './lib/components/ScaleSetup.svelte';
  import ResultsPanel from './lib/components/ResultsPanel.svelte';
  import PresetButtons from './lib/components/PresetButtons.svelte';

  const scale = getScaleState();
  const results = getResultsState();

  let loading = $state(true);
  let error: string | null = $state(null);

  async function init() {
    try {
      const catalog = await loadCatalog();
      initMatcher(getEverydayObjects(catalog));

      // Default: Sun = basketball, show planets
      const sun = getCatalogItem('sun');
      if (sun) {
        scale.setReference(sun);
        const inUnit = units.find(u => u.id === 'in')!;
        const basketball: CustomSize = {
          label: 'Basketball',
          value: 9.55,
          unit: inUnit,
          size_km: 9.55 * inUnit.toKm,
        };
        scale.setScaleTarget(basketball);

        const planetIds = ['mercury', 'venus', 'earth', 'moon', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto'];
        const planets = planetIds.map(getCatalogItem).filter((p): p is NonNullable<typeof p> => p != null);
        results.loadItems(planets);
      }

      loading = false;
    } catch (e) {
      error = e instanceof Error ? e.message : 'Failed to load catalog';
      loading = false;
    }
  }

  init();
</script>

<div class="min-h-screen flex flex-col">
  <Header />

  <main class="flex-1 max-w-7xl mx-auto w-full px-4 py-6 space-y-8">
    {#if loading}
      <div class="flex items-center justify-center py-24">
        <div class="text-cosmos-400 text-lg">Loading catalog...</div>
      </div>
    {:else if error}
      <div class="flex items-center justify-center py-24">
        <div class="text-red-400 text-lg">Error: {error}</div>
      </div>
    {:else}
      <!-- Quick Presets -->
      <PresetButtons />

      <!-- Scale Setup -->
      <ScaleSetup />

      <!-- Results -->
      <ResultsPanel />
    {/if}
  </main>
</div>
