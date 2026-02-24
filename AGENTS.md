# Agent Instructions

This project is for a simple app that allows users to set a size scale and then calculate the sizes of other things, tying them to other objects with pictures, to help them understand how scales change.

## Key Documentation

- [docs/ui-spec.md](docs/ui-spec.md) - What the user sees and does: layouts, controls, interactions, dialogs
- [docs/architecture.md](docs/architecture.md) - Technical architecture
- [docs/roadmap.md](docs/roadmap.md) - Phased implementation plan
- [public/data/input_ss_data.csv](public/data/input_ss_data.csv) - Solar system data taken from NASA (tab-separated, original format)
- [public/data/planet_data.csv](public/data/planet_data.csv) - Planet data from NASA (includes Sun)
- [public/data/ss_data.csv](public/data/ss_data.csv) - Reorganized solar system object data (transposed from input)
- [python/solar_system.py](python/solar_system.py) - Python reference script for scale calculations
- [python/transpose_tbl.py](python/transpose_tbl.py) - Python script to convert input_ss_data.csv to ss_data.csv

Read these docs before making changes. Keep them updated as the architecture evolves.

## General Guidelines

### Technology
- **Framework**: Svelte 5 with Vite (no SvelteKit)
- **Language**: TypeScript in strict mode
- **Styling**: Tailwind CSS
- **State management**: Svelte 5 runes (`$state`, `$derived`, `$effect`) in `.svelte.ts` files

### Code Style
- Prefer simple, readable code over clever abstractions
- Use TypeScript interfaces for all data models and API messages
- Keep components small and focused
- Co-locate related code (component + its types + its store)

### Testing
- Write tests for utility functions and data transformations
- Test store logic independently from components
