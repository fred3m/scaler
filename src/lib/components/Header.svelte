<script lang="ts">
  import type { UnitSystem } from '../types/index.js';
  import { getScaleState } from '../stores/scale.svelte.js';

  const scale = getScaleState();

  const systems: { id: UnitSystem; label: string }[] = [
    { id: 'metric', label: 'Metric' },
    { id: 'imperial', label: 'Imperial' },
    { id: 'scientific', label: 'Scientific' },
  ];
</script>

<header class="flex items-center justify-between px-4 py-3 border-b border-cosmos-800 bg-cosmos-900/80 backdrop-blur-sm">
  <h1 class="text-xl font-bold tracking-wide text-cosmos-100">
    <span class="text-accent">Scaler</span>
  </h1>

  <div class="flex rounded-lg bg-cosmos-800 p-0.5">
    {#each systems as sys}
      <button
        class="px-3 py-1 text-sm rounded-md transition-colors {scale.unitSystem === sys.id
          ? 'bg-accent text-white'
          : 'text-cosmos-300 hover:text-cosmos-100'}"
        onclick={() => scale.setUnitSystem(sys.id)}
      >
        {sys.label}
      </button>
    {/each}
  </div>
</header>
