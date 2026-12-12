// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 440,
  playerSpeed: 6.5,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Grid Zero', orbs: 12, orbSpeed: 3.2, spawnRate: 1.05 },
  { id: 2, name: 'Astral Loop', orbs: 16, orbSpeed: 3.8, spawnRate: 1.3 },
  { id: 3, name: 'Phase Edge', orbs: 20, orbSpeed: 4.5, spawnRate: 1.55 },
  { id: 4, name: 'Drift Peak', orbs: 24, orbSpeed: 5.1, spawnRate: 1.8 },
  { id: 5, name: 'Flux Crest', orbs: 28, orbSpeed: 5.6, spawnRate: 2.05 },
  { id: 6, name: 'Wave Apex', orbs: 32, orbSpeed: 6.0, spawnRate: 2.2 },
];
