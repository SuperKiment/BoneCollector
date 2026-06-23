import type { LootEntry } from '../core/types'

// Table de loot saisonnière : 3 espèces × 4 saisons, biome ville / zone abords_eglise
// completenessWeights : index 0 → complétude 1, …, index 4 → complétude 5
// Les poids reflètent des ossements urbains (tendance faible/moyenne)
export const LOOT_TABLE: readonly LootEntry[] = [
  // ── PIGEON (commun, stable) ───────────────────────────────────────────────
  {
    speciesId: 'pigeon',
    biomeId: 'ville',
    zoneId: 'abords_eglise',
    season: 'printemps',
    weight: 50,
    freshChance: 0.5,
    completenessWeights: [30, 30, 20, 12, 8],
  },
  {
    speciesId: 'pigeon',
    biomeId: 'ville',
    zoneId: 'abords_eglise',
    season: 'ete',
    weight: 55,
    freshChance: 0.6,
    completenessWeights: [28, 32, 22, 12, 6],
  },
  {
    speciesId: 'pigeon',
    biomeId: 'ville',
    zoneId: 'abords_eglise',
    season: 'automne',
    weight: 48,
    freshChance: 0.4,
    completenessWeights: [32, 30, 20, 11, 7],
  },
  {
    speciesId: 'pigeon',
    biomeId: 'ville',
    zoneId: 'abords_eglise',
    season: 'hiver',
    weight: 45,
    freshChance: 0.3,
    completenessWeights: [35, 30, 18, 10, 7],
  },

  // ── RENARD (plus présent en automne/hiver) ───────────────────────────────
  {
    speciesId: 'renard',
    biomeId: 'ville',
    zoneId: 'abords_eglise',
    season: 'printemps',
    weight: 10,
    freshChance: 0.45,
    completenessWeights: [25, 28, 22, 15, 10],
  },
  {
    speciesId: 'renard',
    biomeId: 'ville',
    zoneId: 'abords_eglise',
    season: 'ete',
    weight: 8,
    freshChance: 0.55,
    completenessWeights: [22, 28, 24, 16, 10],
  },
  {
    speciesId: 'renard',
    biomeId: 'ville',
    zoneId: 'abords_eglise',
    season: 'automne',
    weight: 18,
    freshChance: 0.4,
    completenessWeights: [24, 28, 22, 16, 10],
  },
  {
    speciesId: 'renard',
    biomeId: 'ville',
    zoneId: 'abords_eglise',
    season: 'hiver',
    weight: 25,
    freshChance: 0.25,
    completenessWeights: [28, 28, 22, 14, 8],
  },

  // ── FLAMANT (pourquoi_ici — très faible, légèrement + en été) ────────────
  {
    speciesId: 'flamant',
    biomeId: 'ville',
    zoneId: 'abords_eglise',
    season: 'printemps',
    weight: 1,
    freshChance: 0.3,
    completenessWeights: [40, 30, 16, 9, 5],
  },
  {
    speciesId: 'flamant',
    biomeId: 'ville',
    zoneId: 'abords_eglise',
    season: 'ete',
    weight: 2,
    freshChance: 0.5,
    completenessWeights: [38, 30, 18, 9, 5],
  },
  {
    speciesId: 'flamant',
    biomeId: 'ville',
    zoneId: 'abords_eglise',
    season: 'automne',
    weight: 1,
    freshChance: 0.2,
    completenessWeights: [42, 30, 15, 8, 5],
  },
  {
    speciesId: 'flamant',
    biomeId: 'ville',
    zoneId: 'abords_eglise',
    season: 'hiver',
    weight: 1,
    freshChance: 0.1,
    completenessWeights: [45, 28, 15, 7, 5],
  },
]
