/**
 * Logique pure de fouille d'un spot.
 * Aucun import phaser, aucun Math.random(), aucun Date.now().
 * L'ordre RNG est STRICTEMENT FIXE : resolveLoot → makeSpecimen → markSearched.
 */

import { resolveLoot } from './rarity.ts'
import { makeSpecimen } from './specimen.ts'
import { markSearched } from './spots.ts'
import type { Specimen, Clock } from './types.ts'
import type { Rng } from './rng.ts'
import type { SpotState } from './spots.ts'

export interface SearchResult {
  specimen: Specimen
  state: SpotState
}

export function searchSpot(params: {
  spotId: string
  biomeId: string
  zoneId: string
  clock: Clock
  rng: Rng
  state: SpotState
}): SearchResult {
  const { spotId, biomeId, zoneId, clock, rng, state } = params

  // 1. Résolution du loot (consomme le RNG via weightedPick + next)
  const draw = resolveLoot({ biomeId, zoneId, season: clock.season, rng })

  // 2. Fabrication du spécimen (consomme le RNG via nextInt × 2)
  const specimen = makeSpecimen(draw, clock, rng)

  // 3. Marquage du spot comme fouillé (immutable)
  const newState = markSearched(state, spotId)

  // 4. Retour du résultat
  return { specimen, state: newState }
}
