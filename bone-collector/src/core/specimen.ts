/**
 * Fabrique un Specimen à partir d'un LootDraw.
 * L'id est dérivé du RNG (déterministe, jamais Date.now ni compteur global).
 * Aucun import phaser, aucun Math.random().
 */

import type { Specimen, LootDraw, Clock } from './types.ts'
import type { Rng } from './rng.ts'

export function makeSpecimen(draw: LootDraw, clock: Clock, rng: Rng): Specimen {
  // Id reproductible : deux tirages successifs sur le même rng avancent l'état
  const id = `sp_${rng.nextInt(0, 2 ** 31).toString(36)}${rng.nextInt(0, 2 ** 31).toString(36)}`

  return {
    id,
    speciesId: draw.speciesId,
    completeness: draw.completeness,
    quality: null,
    stage: 'raw',
    stageStartDay: clock.day,
    flesh: draw.flesh,
    isChimera: false,
  }
}
