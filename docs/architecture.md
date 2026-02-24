# Architecture

## Application Overview

Scaler (working title) is an app that allows people to understand just how large the solar system, let alone the universe is, and yet how small it gets when going down in size. To do that the app will have a large number of objects with their approximate sizes that allow users to pick an object or distance and associate that with another object or distance.

### Core Features

- **Multiple input methods**
  - Size and unit: Users choose a unit (in various unit systems) and a size
  - Object selection: Users choose from a list of objects, ordered by size
  - Distance selection: Users choose from a set of predetermined distances,
    like the mean distance from the Earth to the Sun,
    the distance to the center of the galaxy, etc.
  - Map locations: Users can choose locations in Google Maps and get the distance between them

- **Set Scale**
  - Using the input selectors users set the scale of the input item. For example the item is Jupiter and the size scale is a basketball

- **Scaled Items**
  - Users can add multiple items using the same selectors used for the inputs.
    In other words if the user adds all of the planets then they will be scaled using
    the scale set for the input (eg. Saturn is a soccer ball, Neptune is a tomato, etc)

## Data

Some basic solar system data is contained in public/data. That data is from NASA and should be correct. I also have a python script that I currently use to generate size scales. It contains some other objects that I've used in the past for models. I'd like you to create a much larger list of perhaps dozens or even a hundred or so objects at different size scales and we'll download creative commons images for as many of those objects as possible. The ones that we can't find images for I'll generate using AI.

## Tech Stack

- **Svelte 5** with Vite (no SvelteKit) — single-page app
- **TypeScript** in strict mode
- **Tailwind CSS** for styling
- **Svelte 5 runes** (`$state`, `$derived`, `$effect`) for state management

## Project Structure

```
src/
├── App.svelte                  # Root component
├── main.ts                     # Entry point
├── app.css                     # Global styles / Tailwind directives
├── lib/
│   ├── components/
│   │   ├── Header.svelte           # App header with title and unit toggle
│   │   ├── ScaleSetup.svelte       # Reference + Scale Target panel pair
│   │   ├── ItemSelector.svelte     # Reusable selector (Object / Custom / Distance tabs)
│   │   ├── ResultsPanel.svelte     # Grid of result cards with Add button
│   │   ├── ResultCard.svelte       # Single scaled item display
│   │   └── PresetButtons.svelte    # Quick preset scenario buttons
│   ├── stores/
│   │   ├── scale.svelte.ts         # Core scale state (reference, target, factor)
│   │   └── results.svelte.ts       # Scaled results list state
│   ├── data/
│   │   ├── catalog.ts              # Master object catalog (loaded from JSON)
│   │   ├── distances.ts            # Preset distance definitions
│   │   ├── everyday-objects.ts     # Everyday comparison objects
│   │   └── units.ts                # Unit definitions and conversions
│   ├── utils/
│   │   ├── scaling.ts              # Scale factor computation, unit auto-selection
│   │   ├── matching.ts             # Find nearest comparable everyday object
│   │   └── format.ts               # Number formatting, unit display
│   └── types/
│       └── index.ts                # All TypeScript interfaces
public/
├── data/
│   ├── catalog.json                # Master object catalog (generated from CSVs + additions)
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

For a scaled size, find the everyday object whose size is closest (by ratio). Only return a match if the ratio is within ~2x (i.e., not wildly off). This is the same logic as `get_nearest_obj` in the Python script.

## Data Pipeline

### Object Catalog

The master catalog (`public/data/catalog.json`) is the single source of truth for the app. It combines:

1. Solar system data from the NASA CSVs (planets, Sun, Moon, Pluto)
2. Additional astronomical objects (other moons, asteroids, stars, galaxies, nebulae)
3. Everyday comparison objects (from the Python script's `objects` dict, expanded significantly)
4. Structures and geographic features

The catalog is a flat JSON array of `CatalogItem` objects. A build-time or manual script can regenerate it from the source CSVs plus additional data files.
