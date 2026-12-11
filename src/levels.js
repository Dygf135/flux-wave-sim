// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 410,
  playerSpeed: 6.1,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Grid Zero', orbs: 12, orbSpeed: 3.0, spawnRate: 1.0 },
  { id: 2, name: 'Astral Loop', orbs: 16, orbSpeed: 3.6, spawnRate: 1.25 },
  { id: 3, name: 'Phase Edge', orbs: 20, orbSpeed: 4.3, spawnRate: 1.5 },
  { id: 4, name: 'Drift Peak', orbs: 24, orbSpeed: 4.9, spawnRate: 1.75 },
  { id: 5, name: 'Flux Crest', orbs: 28, orbSpeed: 5.4, spawnRate: 2.0 },
];
