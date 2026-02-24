import type { Category } from '../types/index.js';

const categoryLabels: Record<Category, string> = {
  star: 'Stars',
  planet: 'Planets',
  'dwarf-planet': 'Dwarf Planets',
  moon: 'Moons',
  asteroid: 'Asteroids',
  comet: 'Comets',
  galaxy: 'Galaxies',
  nebula: 'Nebulae',
  everyday: 'Everyday Objects',
  geographic: 'Geographic Features',
  microscopic: 'Microscopic',
  structure: 'Structures',
};

export function categoryLabel(cat: Category): string {
  return categoryLabels[cat] ?? cat;
}

const categoryColorClasses: Record<Category, string> = {
  star: 'bg-cat-star',
  planet: 'bg-cat-planet',
  'dwarf-planet': 'bg-cat-dwarf-planet',
  moon: 'bg-cat-moon',
  asteroid: 'bg-cat-asteroid',
  comet: 'bg-cat-comet',
  galaxy: 'bg-cat-galaxy',
  nebula: 'bg-cat-nebula',
  everyday: 'bg-cat-everyday',
  geographic: 'bg-cat-geographic',
  microscopic: 'bg-cat-microscopic',
  structure: 'bg-cat-structure',
};

const categoryTextClasses: Record<Category, string> = {
  star: 'text-cat-star',
  planet: 'text-cat-planet',
  'dwarf-planet': 'text-cat-dwarf-planet',
  moon: 'text-cat-moon',
  asteroid: 'text-cat-asteroid',
  comet: 'text-cat-comet',
  galaxy: 'text-cat-galaxy',
  nebula: 'text-cat-nebula',
  everyday: 'text-cat-everyday',
  geographic: 'text-cat-geographic',
  microscopic: 'text-cat-microscopic',
  structure: 'text-cat-structure',
};

export function categoryBgClass(cat: Category): string {
  return categoryColorClasses[cat] ?? 'bg-cosmos-600';
}

export function categoryTextClass(cat: Category): string {
  return categoryTextClasses[cat] ?? 'text-cosmos-400';
}
