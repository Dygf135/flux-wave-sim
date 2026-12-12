// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 425,
  playerSpeed: 6.3,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Grid Zero', orbs: 12, orbSpeed: 3.1, spawnRate: 1.0 },
  { id: 2, name: 'Astral Loop', orbs: 16, orbSpeed: 3.7, spawnRate: 1.25 },
  { id: 3, name: 'Phase Edge', orbs: 20, orbSpeed: 4.4, spawnRate: 1.5 },
  { id: 4, name: 'Drift Peak', orbs: 24, orbSpeed: 5.0, spawnRate: 1.75 },
  { id: 5, name: 'Flux Crest', orbs: 28, orbSpeed: 5.5, spawnRate: 2.0 },
];
