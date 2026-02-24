# Architecture

## Application Overview

Scaler is an app that allows people to understand just how large the solar system, let alone the universe is, and yet how small it gets when going down in size. To do that the app has a large catalog of objects with their sizes that allow users to pick an object or distance and associate that with another object or distance.

### Core Features

- **Multiple input methods**
  - Size and unit: Users choose a unit (in various unit systems) and a size
  - Object selection: Users choose from a list of objects, ordered by size
  - Distance selection: Users choose from a set of predetermined distances,
    like the mean distance from the Earth to the Sun,
    the distance to the center of the galaxy, etc.
  - Map locations: Users can choose locations in Google Maps and get the distance between them (Phase 3)

- **Set Scale**
  - Using the input selectors users set the scale of the input item. For example the item is Jupiter and the size scale is a basketball

- **Scaled Items**
  - Users can add multiple items using the same selectors used for the inputs.
    In other words if the user adds all of the planets then they will be scaled using
    the scale set for the input (eg. Saturn is a soccer ball, Neptune is a tomato, etc)

- **Quick Presets**
  - Solar System Sizes: Sun as basketball, all planets as result cards
  - Space Distances: Neptune orbit as football field, all solar system distances as results
  - Star Sizes: Sun as basketball, notable stars compared
  - Microscopic World: Human hair as football field, cells/bacteria/atoms as results
  - Earth as a Marble: Earth as 1-inch marble, planets scaled accordingly

## Data

The master catalog (`public/data/catalog.json`) contains 109 objects across 12 categories. Solar system data is sourced from NASA. The Python reference scripts (`python/solar_system.py`, `python/transpose_tbl.py`) contain the original scale calculation logic that the app's algorithms are based on.

## Tech Stack

- **Svelte 5** with Vite (no SvelteKit) — single-page app
- **TypeScript** in strict mode
- **Tailwind CSS v4** with CSS-first `@theme` config (no tailwind.config.js)
- **Svelte 5 runes** (`$state`, `$derived`, `$effect`) for state management

## Project Structure

```
src/
├── App.svelte                  # Root component — loads catalog, sets defaults, composes layout
├── main.ts                     # Entry point
├── app.css                     # Tailwind directives + @theme (cosmos palette, category colors)
├── lib/
│   ├── components/
│   │   ├── Header.svelte           # App header with title and unit system toggle
│   │   ├── ScaleSetup.svelte       # Reference + Scale Target panel pair
│   │   ├── ItemSelector.svelte     # Reusable selector (Object / Custom / Distance tabs)
│   │   ├── ResultsPanel.svelte     # Grid of result cards with Add button
│   │   ├── ResultCard.svelte       # Single scaled item display
│   │   ├── PresetButtons.svelte    # Quick preset scenario buttons
│   │   └── categoryHelpers.ts      # Category label + color class helpers
│   ├── stores/
│   │   ├── scale.svelte.ts         # Core scale state (reference, target, unit system, derived factor)
│   │   └── results.svelte.ts       # Scaled results list state (derived scaled sizes + matches)
│   ├── data/
│   │   ├── catalog.ts              # Master object catalog (async loader from JSON)
│   │   ├── distances.ts            # 23 preset distance definitions
│   │   ├── everyday-objects.ts     # Everyday comparison object extractor
│   │   └── units.ts                # 14 unit definitions and conversion functions
│   ├── utils/
│   │   ├── scaling.ts              # Scale factor computation, apply scale
│   │   ├── matching.ts             # Find nearest comparable everyday object (1.5x threshold)
│   │   └── format.ts               # Number formatting, best unit selection, scale factor display
│   └── types/
│       └── index.ts                # All TypeScript interfaces and type guards
public/
├── data/
│   ├── catalog.json                # 109-item master catalog (12 categories)
│   ├── input_ss_data.csv           # Raw NASA data (tab-separated)
│   ├── planet_data.csv             # NASA planet data (includes Sun)
│   └── ss_data.csv                 # Transposed/cleaned solar system data
└── images/
    ├── objects/                    # Images of astronomical objects
    └── comparisons/                # Images of everyday comparison objects
```

## Data Model

### CatalogItem

Every scalable thing in the app — planets, stars, everyday objects, buildings, etc.

```typescript
interface CatalogItem {
  id: string;                          // Unique identifier (e.g., "jupiter", "basketball")
  name: string;                        // Display name
  category: Category;
  size_km: number;                     // Canonical size in kilometers
  description?: string;                // Short description
  image?: string;                      // Path to image in public/images/
  source?: string;                     // Data source attribution
}

type Category =
  | "star"
  | "planet"
  | "dwarf-planet"
  | "moon"
  | "asteroid"
  | "comet"
  | "galaxy"
  | "nebula"
  | "everyday"        // Balls, fruits, buildings, vehicles, etc.
  | "geographic"      // Mountains, countries, continents
  | "microscopic"     // Cells, molecules, atoms
  | "structure";      // Buildings, monuments
```

### PresetDistance

A well-known distance between two things.

```typescript
interface PresetDistance {
  id: string;
  name: string;                        // e.g., "Earth to Sun"
  from: string;                        // e.g., "Earth"
  to: string;                          // e.g., "Sun"
  distance_km: number;
  category: DistanceCategory;
}

type DistanceCategory =
  | "solar-system"
  | "stellar"
  | "galactic"
  | "intergalactic"
  | "terrestrial";
```

### ScaleState

The core application state.

```typescript
interface ScaleState {
  referenceItem: CatalogItem | CustomSize | PresetDistance;
  scaleTarget: CatalogItem | CustomSize;
  scaleFactor: number;                 // Computed: scaleTarget.size / referenceItem.size
  resultItems: ScaledResult[];
  mode: "size" | "distance";
  unitSystem: "metric" | "imperial" | "scientific";
}

interface CustomSize {
  label?: string;
  value: number;
  unit: Unit;
  size_km: number;                     // Computed from value + unit
}

interface ScaledResult {
  item: CatalogItem | CustomSize | PresetDistance;
  scaledSize_km: number;               // item.size_km * scaleFactor
  displaySize: { value: number; unit: string };  // Auto-selected best unit
  comparableObject?: CatalogItem;      // Nearest everyday object match
}
```

### Unit

```typescript
interface Unit {
  id: string;           // e.g., "km", "au", "ly"
  name: string;         // e.g., "Kilometers", "Astronomical Units"
  abbreviation: string; // e.g., "km", "AU", "ly"
  toKm: number;         // Conversion factor to kilometers
  system: "metric" | "imperial" | "scientific";
}
```

## Key Algorithms

### Scale Factor Computation

```
scaleFactor = scaleTarget.size_km / referenceItem.size_km
```

For every result item:
```
scaledSize = item.size_km * scaleFactor
```

### Best Unit Selection

Given a `size_km`, pick the unit that produces the most readable number. Logic (for metric):

| Range | Unit |
|---|---|
| < 0.000001 km (< 1 mm) | micrometers (μm) |
| < 0.001 km (< 1 m) | millimeters or centimeters |
| < 1 km | meters |
| < 10,000 km | kilometers |
| < 1e8 km (~0.7 AU) | kilometers |
| < 1e13 km (~1 ly) | AU |
| < 1e16 km (~1 kpc) | light-years |
| ≥ 1e16 km | parsecs or kpc/Mpc |

Imperial follows similar logic with inches → feet → miles.

### Nearest Comparable Object

For a scaled size, find the everyday object whose size is closest (by ratio). Only return a match if the ratio is within 1.5x (matching the Python reference script's `get_nearest_obj` threshold).

## Data Pipeline

### Object Catalog

The master catalog (`public/data/catalog.json`) is the single source of truth for the app. It combines:

1. Solar system data from the NASA CSVs (planets, Sun, Moon, Pluto)
2. Additional astronomical objects (other moons, asteroids, stars, galaxies, nebulae)
3. Everyday comparison objects (from the Python script's `objects` dict, expanded to 39 items)
4. Structures, geographic features, and microscopic items

The catalog is a flat JSON array of `CatalogItem` objects. All sizes are stored in kilometers.

### Preset Distances

23 preset distances are defined in `distances.ts`, covering:
- Solar system: Sun to all planets, asteroid belt, Kuiper belt, Oort cloud edges
- Stellar: Sun to Alpha Centauri, Sirius, Betelgeuse
- Galactic: Sun to galactic center
- Intergalactic: Milky Way to Andromeda
