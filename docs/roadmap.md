# Roadmap

## Phase 1: Core MVP

Get the basic scale engine working with a usable UI.

### Data
- [ ] Create `catalog.json` with ~100+ objects spanning all categories:
  - Solar system bodies (Sun, planets, major moons, dwarf planets, notable asteroids)
  - Stars (Betelgeuse, Sirius, Proxima Centauri, VY Canis Majoris, etc.)
  - Everyday objects (balls, fruits, coins, vehicles, buildings, landmarks)
  - Geographic features (mountains, lakes, countries, continents)
  - Microscopic items (cells, bacteria, viruses, atoms, molecules)
- [ ] Gather Creative Commons images for as many catalog items as possible
- [ ] Define preset distances (Earth–Moon, Earth–Sun, to Alpha Centauri, galactic center, etc.)
- [ ] Define unit conversion tables

### Core Logic
- [ ] Implement unit conversion utilities (`units.ts`)
- [ ] Implement scale factor computation (`scaling.ts`)
- [ ] Implement best-unit auto-selection (`format.ts`)
- [ ] Implement nearest-comparable-object matching (`matching.ts`)
- [ ] Create scale store with Svelte 5 runes (`scale.svelte.ts`)
- [ ] Create results store (`results.svelte.ts`)

### UI Components
- [ ] App shell with Header
- [ ] ScaleSetup component (reference + scale target)
- [ ] ItemSelector with Object tab (searchable dropdown)
- [ ] ItemSelector with Custom Size tab (number + unit)
- [ ] ResultsPanel with grid of ResultCards
- [ ] ResultCard showing real size, scaled size, comparable object, and images
- [ ] Responsive layout (desktop grid, mobile stack)

### Styling
- [ ] Set up Tailwind CSS
- [ ] Dark cosmic theme
- [ ] Category color coding

## Phase 2: Enhanced Features

Build out the remaining input methods and richer interactions.

### Data
- [ ] Add distance catalog entries for distance mode
- [ ] Expand everyday objects catalog for better matching coverage

### Features
- [ ] Distance mode toggle (scale distances instead of diameters)
- [ ] ItemSelector Distance tab (preset distance picker)
- [ ] Quick preset buttons (Solar System sizes, Solar System distances, Stars)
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
