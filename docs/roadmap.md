# Roadmap

## Phase 1: Core MVP (Complete)

Get the basic scale engine working with a usable UI.

### Data
- [x] Create `catalog.json` with 109 objects spanning all 12 categories:
  - Solar system bodies (Sun, 8 planets, Moon, Pluto, major moons, dwarf planets, asteroids, Halley's comet)
  - Stars (Betelgeuse, Sirius, Proxima Centauri, VY Canis Majoris, UY Scuti, etc.)
  - Everyday objects (39 items: balls, fruits, coins, plates, seeds, grains)
  - Geographic features (mountains, reefs, seas, countries, continents)
  - Structures (Eiffel Tower, Burj Khalifa, Golden Gate Bridge, ISS, etc.)
  - Microscopic items (cells, bacteria, viruses, atoms, molecules)
  - Galaxies (Milky Way, Andromeda, IC 1101, LMC)
  - Nebulae (Orion, Eagle, Crab)
- [x] Define 23 preset distances (Earth–Moon, Sun to all planets, asteroid/Kuiper/Oort belts, to Alpha Centauri, Sirius, Betelgeuse, galactic center, Andromeda)
- [x] Define unit conversion tables (14 units: metric, imperial, scientific)
- [ ] Gather Creative Commons images for catalog items

### Core Logic
- [x] Implement unit conversion utilities (`units.ts`)
- [x] Implement scale factor computation (`scaling.ts`)
- [x] Implement best-unit auto-selection (`format.ts`)
- [x] Implement nearest-comparable-object matching (`matching.ts`, 1.5x threshold)
- [x] Create scale store with Svelte 5 runes (`scale.svelte.ts`)
- [x] Create results store (`results.svelte.ts`)

### UI Components
- [x] App shell with Header (title + unit system segmented toggle)
- [x] ScaleSetup component (reference + scale target side-by-side panels)
- [x] ItemSelector with Object tab (searchable dropdown grouped by category)
- [x] ItemSelector with Custom Size tab (number + unit picker)
- [x] ItemSelector with Distance tab (preset distance picker)
- [x] ResultsPanel with responsive grid of ResultCards + Add Item button
- [x] ResultCard showing real size, scaled size, comparable object, category color placeholder
- [x] Quick preset buttons: Solar System Sizes, Space Distances, Star Sizes, Microscopic World, Earth as a Marble
- [x] Category color helper (maps category to Tailwind color classes)
- [x] Responsive layout (desktop 4-col grid → tablet 2-col → mobile stack)

### Styling
- [x] Tailwind CSS v4 with CSS-first `@theme` config
- [x] Dark cosmic theme (cosmos-950 through cosmos-100 palette)
- [x] Category color coding (12 distinct colors)
- [x] Scrollbar theming, focus ring styling

## Phase 2: Enhanced Features

Build out the remaining input methods and richer interactions.

### Data
- [ ] Expand everyday objects catalog for better matching coverage
- [ ] Add more distance presets (terrestrial distances, within-solar-system distances)

### Features
- [ ] Distance mode toggle (scale distances instead of diameters)
- [ ] Sort options for results (by scaled size, real size, alphabetical)
- [ ] Persist user selections in URL query params or localStorage

### UI Polish
- [ ] Animated transitions when scale changes
- [ ] Smooth card reordering on sort
- [ ] Improved image loading (lazy load, placeholders)
- [ ] Tooltips with extra info on hover

## Phase 3: Advanced

### Features
- [ ] Map integration: pick two points, get distance, use as reference or result
- [ ] Shareable links (encode full state in URL)
- [ ] "Fun facts" annotations on result cards (e.g., "at this scale, you could walk to Mars in 3 hours")
- [ ] Visual scale bar / ruler showing the scale factor graphically
- [ ] Side-by-side image comparison (overlay scaled object on everyday object photo)

### Performance & Quality
- [ ] Comprehensive tests for scaling, unit conversion, and matching logic
- [ ] Accessibility audit (keyboard navigation, screen reader support, color contrast)
- [ ] PWA support (offline use, installable)
