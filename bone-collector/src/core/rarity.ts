/**
 * Résolution du loot — logique pure déterministe.
 * Consomme le RNG dans un ordre STRICTEMENT FIXE pour garantir le déterminisme.
 * Aucun import phaser, aucun Date.now(), aucun Math.random().
 */

import type { Season, LootDraw } from './types.ts'
import type { Rng } from './rng.ts'
import { LOOT_TABLE } from '../data/lootTables.ts'

export function resolveLoot(params: {
  biomeId: string
  zoneId: string
  season: Season
  rng: Rng
}): LootDraw {
  const { biomeId, zoneId, season, rng } = params

  // 1. Filtrage par biome + zone + saison
  const candidats = LOOT_TABLE.filter(
    e => e.biomeId === biomeId && e.zoneId === zoneId && e.season === season
  )
  if (candidats.length === 0) {
    throw new Error(
      `resolveLoot : aucun candidat pour biome="${biomeId}" zone="${zoneId}" saison="${season}"`
    )
  }

  // 2. Tirage pondéré de l'entrée
  const entree = rng.weightedPick(
    candidats.map(e => ({ value: e, weight: e.weight }))
  )

  // 3. Tirage chair fraîche
  const flesh = rng.next() < entree.freshChance

  // 4. Complétude corrélée
  let completeness: 1 | 2 | 3 | 4 | 5
  if (flesh) {
    // Chair fraîche → toujours complet
    completeness = 5
  } else {
    // Squelette → distribution depuis la table
    completeness = rng.weightedPick(
      entree.completenessWeights.map((w, i) => ({ value: (i + 1) as 1 | 2 | 3 | 4 | 5, weight: w }))
    )
  }

  // 5. Résultat
  return { speciesId: entree.speciesId, flesh, completeness }
}
