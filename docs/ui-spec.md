# UI/UX Specification

## Overview

The app is a single-page tool that lets users pick any object or distance, assign it a familiar size, and instantly see how everything else scales. The goal is to make the incomprehensible sizes of the universe (and the microscopic world) tangible by mapping them onto everyday objects and distances.

## Layout

```
┌──────────────────────────────────────────────────────┐
│  Logo/Title                              [Unit Sys]  │
├──────────────────────────────────────────────────────┤
│                                                      │
│  ┌─────────────────────┐  ┌────────────────────────┐ │
│  │  REFERENCE ITEM     │  │  SCALE TO              │ │
│  │  [selector]         │  │  [selector]            │ │
│  │                     │  │                        │ │
│  │  "If Jupiter were..." │  │  "...the size of a    │ │
│  │                     │  │   basketball"          │ │
│  └─────────────────────┘  └────────────────────────┘ │
│                                                      │
│  Scale factor: 1 : 1,507,000,000                     │
│                                                      │
│  ┌──────────────────────────────────────────────────┐ │
│  │  SCALED RESULTS                    [+ Add Item]  │ │
│  │                                                  │ │
│  │  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐           │ │
│  │  │ img  │ │ img  │ │ img  │ │ img  │           │ │
│  │  │      │ │      │ │      │ │      │           │ │
│  │  │Saturn│ │Earth │ │Mars  │ │Moon  │           │ │
│  │  │soccer│ │cherry│ │blue- │ │pea   │           │ │
│  │  │ball  │ │      │ │berry │ │      │           │ │
│  │  └──────┘ └──────┘ └──────┘ └──────┘           │ │
│  │                                                  │ │
│  └──────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────┘
```

On mobile the Reference Item and Scale To selectors stack vertically.

## Sections

### Header

- App name/logo (left)
- Unit system toggle (right): Metric / Imperial / Scientific

### Scale Setup

Two side-by-side panels that form a sentence: **"If [reference] were [scale target]..."**

Each panel uses an **Item Selector** (see below) to pick what it represents.

- **Reference Item** (left): The thing whose real size anchors the scale. Example: Jupiter (diameter 142,984 km).
- **Scale Target** (right): The familiar size the reference maps to. Example: a basketball (9.55 inches).

Below the two panels, display the computed **scale factor** (e.g., "1 : 1,507,000,000").

### Item Selector

The item selector is reused in multiple places (reference, scale target, and adding result items). It supports these input modes, selectable via tabs or a segmented control:

1. **Object** — Pick from the object catalog
   - Searchable dropdown grouped by category (Solar System, Stars, Galaxies, Everyday Objects, Buildings, etc.)
   - Shows the object's real size next to its name
   - Thumbnail image if available

2. **Custom Size** — Enter a number and pick units
   - Numeric input + unit dropdown (mm, cm, m, km, in, ft, mi, AU, light-year, parsec, etc.)
   - Optionally give it a label (e.g., "My house")

3. **Distance** — Pick a well-known distance
   - Dropdown of preset distances (Earth–Moon, Earth–Sun, Sun–Alpha Centauri, diameter of Milky Way, etc.)
   - Shows real value in best units

4. **Map** *(Phase 3)* — Pick two points on a map
   - Embedded map with two draggable pins
   - Shows computed distance between them

### Scaled Results

A list of items the user has added, each displayed as a **Result Card**.

- **[+ Add Item]** button opens the Item Selector to add a new item
- Items can be removed with an X button
- Pre-populated with a sensible default set (e.g., all planets) on first load

#### Result Card

Each card shows:
- **Image** of the object (or a placeholder icon)
- **Object name**
- **Real size** in best natural units (e.g., "142,984 km" or "3,475 km")
- **Scaled size** in the most intuitive unit (auto-selected: mm → in → ft → mi, etc.)
- **Comparable object**: the nearest everyday object to the scaled size (e.g., "~ a soccer ball"). Only shown when a close match exists.
- **Comparable image**: image of the comparable everyday object (when available)

Cards are sorted by scaled size (largest first) by default. Users can toggle to sort alphabetically or by real size.

### Mode Toggle (Phase 2)

A toggle between:
- **Size mode**: Scale based on object diameters (default)
- **Distance mode**: Scale based on distances from a central body (e.g., distance from the Sun)

In distance mode, the result cards show scaled distances rather than scaled diameters. This lets users understand, for example, "if Neptune's orbit fit on a football field, Earth would be on the 3-yard line."

## Interactions

### Setting the Scale
1. User selects a reference item (e.g., "Sun" from the Object tab)
2. User selects a scale target (e.g., types "8 ft" in Custom Size)
3. Scale factor is computed automatically
4. All result cards update instantly

### Adding Items
1. User clicks [+ Add Item]
2. Item Selector appears (as a modal or inline panel)
3. User picks an object, types a size, or selects a distance
4. New result card appears in the results grid

### Removing Items
- Hover/focus on a card reveals an X button in the top-right corner
- Click to remove (no confirmation needed)

### Quick Presets
Preset buttons for common scenarios:
- "Solar System Sizes" — Sun as a basketball, all planets as results
- "Space Distances" — Neptune orbit as a football field, all planet/belt/cloud distances as results
- "Star Sizes" — Sun as a basketball, notable stars compared
- "Microscopic World" — Human hair width as a football field, cells/bacteria/atoms as results
- "Earth as a Marble" — Earth as a 1-inch marble, planets scaled accordingly

## Responsive Behavior

| Breakpoint | Layout |
|---|---|
| Desktop (>1024px) | Scale setup panels side by side, result cards in a grid (3-4 columns) |
| Tablet (768-1024px) | Scale setup panels side by side, result cards in 2 columns |
| Mobile (<768px) | Scale setup panels stacked, result cards in a single column list |

## Visual Design Notes

- Clean, dark theme with a space/cosmic feel (dark navy/black background)
- Cards use subtle borders and shadows, not heavy boxes
- Images are circular or rounded-square thumbnails
- Scale factor displayed prominently between the two selector panels
- Smooth transitions when scale changes and card sizes update
- Use color coding by category (e.g., warm tones for stars, blues for planets, greens for everyday objects)