<script lang="ts">
  import { getCatalogItem } from '../data/catalog.js';
  import { getPresetDistance } from '../data/distances.js';
  import { getScaleState } from '../stores/scale.svelte.js';
  import { getResultsState } from '../stores/results.svelte.js';
  import { units } from '../data/units.js';
  import type { CustomSize, CatalogItem, PresetDistance } from '../types/index.js';

  const scale = getScaleState();
  const results = getResultsState();

  function makeCustomSize(value: number, unitId: string, label: string): CustomSize {
    const unit = units.find(u => u.id === unitId)!;
    return { label, value, unit, size_km: value * unit.toKm };
  }

  function loadSolarSystemSizes() {
    const sun = getCatalogItem('sun');
    if (!sun) return;

    scale.setReference(sun);
    scale.setScaleTarget(makeCustomSize(9.55, 'in', 'Basketball'));

    const planetIds = ['mercury', 'venus', 'earth', 'moon', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto'];
    const planets = planetIds.map(getCatalogItem).filter((p): p is CatalogItem => p != null);
    results.loadItems(planets);
  }

  function loadSpaceDistances() {
    const neptuneOrbit = getPresetDistance('sun-neptune');
    if (!neptuneOrbit) return;

    scale.setReference(neptuneOrbit);
    scale.setScaleTarget(makeCustomSize(300, 'ft', 'Football field'));

    const distanceIds = [
      'sun-mercury', 'sun-venus', 'sun-earth', 'sun-mars',
      'sun-jupiter', 'sun-saturn', 'sun-uranus',
      'asteroid-belt-inner', 'asteroid-belt-outer',
      'sun-pluto',
      'kuiper-belt-inner', 'kuiper-belt-outer',
      'oort-cloud-inner', 'oort-cloud-outer',
      'sun-alpha-centauri',
    ];
    const distances = distanceIds.map(getPresetDistance).filter((d): d is PresetDistance => d != null);
    results.loadItems(distances);
  }

  function loadStars() {
    const sun = getCatalogItem('sun');
    if (!sun) return;

    scale.setReference(sun);
    scale.setScaleTarget(makeCustomSize(9.55, 'in', 'Basketball'));

    const starIds = ['proxima-centauri', 'alpha-centauri-a', 'sirius', 'arcturus', 'aldebaran', 'rigel', 'betelgeuse', 'vy-canis-majoris', 'uy-scuti'];
    const stars = starIds.map(getCatalogItem).filter((s): s is CatalogItem => s != null);
    results.loadItems(stars);
  }

  function loadMicroscopic() {
    const hairWidth = getCatalogItem('human-hair-width');
    if (!hairWidth) return;

    scale.setReference(hairWidth);
    scale.setScaleTarget(makeCustomSize(300, 'ft', 'Football field'));

    const microIds = [
      'amoeba', 'human-egg-cell', 'grain-of-pollen', 'white-blood-cell',
      'red-blood-cell', 'bacterium-e-coli', 'influenza-virus', 'dna-width',
      'water-molecule', 'hydrogen-atom',
    ];
    const items = microIds.map(getCatalogItem).filter((s): s is CatalogItem => s != null);
    results.loadItems(items);
  }

  function loadEverydayComparison() {
    const earth = getCatalogItem('earth');
    if (!earth) return;

    scale.setReference(earth);
    scale.setScaleTarget(makeCustomSize(1, 'in', 'Marble'));

    const ids = ['sun', 'mercury', 'venus', 'mars', 'moon', 'jupiter', 'saturn', 'uranus', 'neptune'];
    const items = ids.map(getCatalogItem).filter((s): s is CatalogItem => s != null);
    results.loadItems(items);
  }
</script>

<div class="flex flex-wrap gap-2">
  <button
    class="px-3 py-1.5 text-sm rounded-lg bg-cosmos-800 border border-cosmos-700 text-cosmos-300
           hover:border-accent hover:text-cosmos-100 transition-colors"
    onclick={loadSolarSystemSizes}
  >
    Solar System Sizes
  </button>
  <button
    class="px-3 py-1.5 text-sm rounded-lg bg-cosmos-800 border border-cosmos-700 text-cosmos-300
           hover:border-accent hover:text-cosmos-100 transition-colors"
    onclick={loadSpaceDistances}
  >
    Space Distances
  </button>
  <button
    class="px-3 py-1.5 text-sm rounded-lg bg-cosmos-800 border border-cosmos-700 text-cosmos-300
           hover:border-accent hover:text-cosmos-100 transition-colors"
    onclick={loadStars}
  >
    Star Sizes
  </button>
  <button
    class="px-3 py-1.5 text-sm rounded-lg bg-cosmos-800 border border-cosmos-700 text-cosmos-300
           hover:border-accent hover:text-cosmos-100 transition-colors"
    onclick={loadMicroscopic}
  >
    Microscopic World
  </button>
  <button
    class="px-3 py-1.5 text-sm rounded-lg bg-cosmos-800 border border-cosmos-700 text-cosmos-300
           hover:border-accent hover:text-cosmos-100 transition-colors"
    onclick={loadEverydayComparison}
  >
    Earth as a Marble
  </button>
</div>
